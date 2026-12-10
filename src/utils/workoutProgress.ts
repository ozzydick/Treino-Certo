import { WorkoutSessionItem, WorkoutSessionSetLog } from '../types';

export interface ExerciseProgressPoint {
  sessionId: string;
  date: string;
  label: string;
  maxWeightKg: number;
  estimatedOneRepMaxKg: number;
  bestSetVolumeKg: number;
  /** Volume total do exercício na sessão (soma das séries de trabalho concluídas). */
  sessionVolumeKg: number;
  reps: number;
}

export interface ExercisePersonalRecord {
  exerciseId: string;
  exerciseName: string;
  maxWeightKg: number;
  estimatedOneRepMaxKg: number;
  bestSetVolumeKg: number;
  /** Maior volume do exercício numa única sessão (soma das séries concluídas). */
  maxSessionVolumeKg: number;
  /** Melhor série: a de maior 1RM estimado (carga e reps da série). */
  bestSet: { weightKg: number; reps: number; date: string };
  achievedAt: string;
  sessionId: string;
  reps: number;
}

const isValidSet = (set: WorkoutSessionSetLog): boolean =>
  set.completed && Number.isFinite(set.actualWeightKg) && set.actualWeightKg >= 0 &&
  Number.isFinite(set.actualReps) && set.actualReps > 0;

// Epley: aplicado somente a séries de até 12 repetições; não estima cargas máximas
// a partir de séries longas, aquecimento ou séries incompletas.
export const estimateOneRepMax = (weightKg: number, reps: number): number =>
  weightKg > 0 && reps > 0 && reps <= 12 ? weightKg * (1 + reps / 30) : 0;

export function buildExerciseProgress(sessions: WorkoutSessionItem[]): Map<string, ExerciseProgressPoint[]> {
  const result = new Map<string, ExerciseProgressPoint[]>();
  // CP15 — só sessões concluídas, sem duplicar por ID e sem sessões futuras
  // (antes, uma sessão com data futura entrava no recorde).
  const seen = new Set<string>();
  const nowMs = Date.now();
  const ordered = [...sessions]
    .filter((s) => {
      if (!s.isCompleted || !s.id || seen.has(s.id)) return false;
      seen.add(s.id);
      const time = new Date(s.startTime).getTime();
      return Number.isFinite(time) && time <= nowMs;
    })
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  for (const session of ordered) {
    for (const exercise of session.exerciseLogs || []) {
      if (exercise.skipped) continue;
      const sets = (exercise.sets || []).filter(isValidSet).filter(s => s.setType !== 'warmup');
      if (!sets.length) continue;
      const best = [...sets].sort((a, b) =>
        estimateOneRepMax(b.actualWeightKg, b.actualReps) - estimateOneRepMax(a.actualWeightKg, a.actualReps) ||
        (b.actualWeightKg * b.actualReps) - (a.actualWeightKg * a.actualReps))[0];
      const point: ExerciseProgressPoint = {
        sessionId: session.id,
        date: session.startTime,
        label: new Date(session.startTime).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        maxWeightKg: Math.max(...sets.map(s => s.actualWeightKg)),
        estimatedOneRepMaxKg: estimateOneRepMax(best.actualWeightKg, best.actualReps),
        bestSetVolumeKg: best.actualWeightKg * best.actualReps,
        sessionVolumeKg: sets.reduce((acc, s) => acc + s.actualWeightKg * s.actualReps, 0),
        reps: best.actualReps,
      };
      const points = result.get(exercise.exerciseId) || [];
      points.push(point);
      result.set(exercise.exerciseId, points);
    }
  }
  return result;
}

export function buildPersonalRecords(sessions: WorkoutSessionItem[]): ExercisePersonalRecord[] {  const progress = buildExerciseProgress(sessions);
  const names = new Map<string, string>();
  sessions.forEach(session => (session.exerciseLogs || []).forEach(ex => names.set(ex.exerciseId, ex.exerciseName)));
  const records: ExercisePersonalRecord[] = [];
  progress.forEach((points, exerciseId) => {
    const candidates = points.filter(p => p.maxWeightKg > 0 || p.estimatedOneRepMaxKg > 0);
    if (!candidates.length) return;
    const best = [...candidates].sort((a, b) =>
      b.estimatedOneRepMaxKg - a.estimatedOneRepMaxKg || b.maxWeightKg - a.maxWeightKg)[0];
    records.push({ exerciseId, exerciseName: names.get(exerciseId) || exerciseId,
      maxWeightKg: Math.max(...points.map(p => p.maxWeightKg)),
      estimatedOneRepMaxKg: best.estimatedOneRepMaxKg,
      bestSetVolumeKg: Math.max(...points.map(p => p.bestSetVolumeKg)),
      maxSessionVolumeKg: Math.max(...points.map(p => p.sessionVolumeKg)),
      bestSet: { weightKg: best.maxWeightKg, reps: best.reps, date: best.date },
      achievedAt: best.date, sessionId: best.sessionId, reps: best.reps });
  });
  return records.sort((a, b) => b.estimatedOneRepMaxKg - a.estimatedOneRepMaxKg || b.maxWeightKg - a.maxWeightKg);
}

export type NewRecordKind = 'maxWeight' | 'oneRepMax' | 'sessionVolume' | 'bestSet';

export interface NewRecordHit {
  exerciseId: string;
  exerciseName: string;
  kind: NewRecordKind;
  /** Novo valor (kg; para sessionVolume/bestSet é volume em kg). */
  value: number;
  previousValue: number;
  /** Repetições da série que gerou o recorde (quando aplicável). */
  reps?: number;
}

export const NEW_RECORD_KIND_LABELS: Record<NewRecordKind, string> = {
  maxWeight: 'Maior carga',
  oneRepMax: 'Maior 1RM estimado',
  sessionVolume: 'Maior volume na sessão',
  bestSet: 'Melhor série',
};

/**
 * CP18 — compara a sessão que está sendo finalizada com os recordes
 * anteriores (CP15) e devolve os recordes batidos NESTA sessão.
 *
 * Regras (as mesmas do cálculo de recordes):
 * - só contam séries concluídas de sessões concluídas, sem aquecimento,
 *   sem séries puladas e sem sessões futuras;
 * - só é "novo recorde" quando há um recorde anterior para superar — a
 *   primeira vez que um exercício é treinado não é celebrada como recorde;
 * - exercícios de peso corporal (carga 0) não geram recorde de carga/1RM,
 *   como no CP15; a progressão deles é em repetições (ver loadProgression).
 */
export function findNewRecords(
  previousSessions: WorkoutSessionItem[],
  currentSession: WorkoutSessionItem
): NewRecordHit[] {
  const previous = new Map(
    buildPersonalRecords(previousSessions).map((r) => [r.exerciseId, r])
  );
  const currentPoints = buildExerciseProgress([currentSession]);
  const hits: NewRecordHit[] = [];

  currentPoints.forEach((points, exerciseId) => {
    const prev = previous.get(exerciseId);
    if (!prev) return; // sem recorde anterior: não celebra a estreia
    const point = points[points.length - 1];
    if (!point) return;
    const name = prev.exerciseName;

    if (point.maxWeightKg > prev.maxWeightKg && point.maxWeightKg > 0) {
      hits.push({ exerciseId, exerciseName: name, kind: 'maxWeight', value: point.maxWeightKg, previousValue: prev.maxWeightKg });
    }
    if (point.estimatedOneRepMaxKg > prev.estimatedOneRepMaxKg && point.estimatedOneRepMaxKg > 0) {
      hits.push({ exerciseId, exerciseName: name, kind: 'oneRepMax', value: point.estimatedOneRepMaxKg, previousValue: prev.estimatedOneRepMaxKg, reps: point.reps });
    }
    if (point.sessionVolumeKg > prev.maxSessionVolumeKg && point.sessionVolumeKg > 0) {
      hits.push({ exerciseId, exerciseName: name, kind: 'sessionVolume', value: point.sessionVolumeKg, previousValue: prev.maxSessionVolumeKg });
    }
    if (point.bestSetVolumeKg > prev.bestSetVolumeKg && point.bestSetVolumeKg > 0) {
      hits.push({ exerciseId, exerciseName: name, kind: 'bestSet', value: point.bestSetVolumeKg, previousValue: prev.bestSetVolumeKg, reps: point.reps });
    }
  });

  // Mais relevante primeiro: maior carga, depois 1RM, volume, melhor série.
  const kindOrder: Record<NewRecordKind, number> = { maxWeight: 0, oneRepMax: 1, sessionVolume: 2, bestSet: 3 };
  return hits.sort((a, b) => kindOrder[a.kind] - kindOrder[b.kind] || b.value - a.value);
}
