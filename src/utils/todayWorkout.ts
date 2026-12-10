/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP14 — Treino do dia e recuperação muscular.
 *
 * Lógica pura (sem React), testada por scripts/test-checkpoint14.mjs.
 * Tudo é calculado a partir de dados que já existem no app: sessões
 * concluídas (WorkoutContext.sessionsHistory), ficha ativa e meta semanal
 * (UserPreferences.goalConfig). Nada é enviado a lugar nenhum; o cálculo
 * roda no aparelho e o app continua 100% offline.
 */

import {
  ExerciseItem,
  MuscleGroupId,
  MUSCLE_GROUP_LABELS,
  WorkoutDivision,
  WorkoutGoalConfig,
  WorkoutPlanItem,
  WorkoutSessionItem,
} from '../types';
import { normalizeCompletedSessions } from './evolutionCalculator';

/** Chave de sessão: abrir a Ficha já na execução do treino do dia. */
export const AUTO_EXECUTING_KEY = 'treino-certo:auto-executing:v1';

const MS_PER_HOUR = 60 * 60 * 1000;

/**
 * Limiar de recuperação por grupo muscular (horas até considerar recuperado).
 *
 * Valores de referência usuais para treino de força, documentados aqui e
 * exibidos na tela — não são prescrição médica nem individualizada: são
 * um guia de regularidade. Grupos grandes (peito, costas, quadríceps,
 * posterior e glúteos) levam mais tempo; os demais, 48h.
 */
export const RECOVERY_THRESHOLD_HOURS: Record<MuscleGroupId, number> = {
  peito: 72,
  costas: 72,
  quadriceps: 72,
  posterior_coxa: 72,
  gluteos: 72,
  ombros: 48,
  biceps: 48,
  triceps: 48,
  panturrilhas: 48,
  abdomen_core: 48,
  corpo_inteiro: 48,
  antebracos: 48,
  trapezio: 48,
  lombar: 48,
  adutores_abdutores: 48,
  pescoco: 48,
  alongamento_mobilidade: 48,
};

export type MuscleRecoveryStatus = 'today' | 'recovering' | 'recovered' | 'never';

export const MUSCLE_RECOVERY_STATUS_LABELS: Record<MuscleRecoveryStatus, string> = {
  today: 'Treinado hoje',
  recovering: 'Em recuperação',
  recovered: 'Recuperado',
  never: 'Nunca treinado',
};

export interface MuscleRecovery {
  muscleGroup: MuscleGroupId;
  label: string;
  status: MuscleRecoveryStatus;
  /** Timestamp (ms) do último treino com este grupo, ou null. */
  lastTrainedAtMs: number | null;
  /** Horas desde o último treino, ou null quando nunca treinado. */
  hoursSince: number | null;
  recoveryThresholdHours: number;
  /** Horas restantes até considerar recuperado (0 quando recuperado/nunca). */
  hoursUntilRecovered: number;
}

export type ExerciseResolver = (id: string) => ExerciseItem | undefined;

const ALL_GROUPS = Object.keys(MUSCLE_GROUP_LABELS) as MuscleGroupId[];

function sameLocalDay(aMs: number, bMs: number): boolean {
  const a = new Date(aMs);
  const b = new Date(bMs);
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * Para cada um dos 17 grupos musculares, encontra o último treino a partir
 * das sessões concluídas. Um grupo conta como treinado quando aparece como
 * músculo principal OU secundário de um exercício com ao menos uma série
 * concluída (não pulada, com repetições registradas) — o trabalho secundário
 * também gera fadiga. O instante do treino é o fim da sessão (endTime), ou
 * o início quando o fim não existe.
 */
export function calculateMuscleRecovery(
  sessions: WorkoutSessionItem[],
  resolveExercise: ExerciseResolver,
  nowMs: number = Date.now()
): MuscleRecovery[] {
  const valid = normalizeCompletedSessions(sessions, nowMs);
  const lastByGroup = new Map<MuscleGroupId, number>();

  for (const session of valid) {
    const trainedAt = new Date(session.endTime || session.startTime).getTime();
    if (!Number.isFinite(trainedAt)) continue;
    if (!Array.isArray(session.exerciseLogs)) continue;

    for (const log of session.exerciseLogs) {
      if (log.skipped) continue;
      const hasCompletedSet = (log.sets || []).some(
        (s) => s.completed && s.actualReps > 0
      );
      if (!hasCompletedSet) continue;

      const exercise = resolveExercise(log.exerciseId);
      if (!exercise) continue;

      const groups = new Set<MuscleGroupId>([
        exercise.primaryMuscleGroup,
        ...(exercise.secondaryMuscleGroups || []),
      ]);
      for (const group of groups) {
        const prev = lastByGroup.get(group);
        if (prev === undefined || trainedAt > prev) {
          lastByGroup.set(group, trainedAt);
        }
      }
    }
  }

  return ALL_GROUPS.map((group) => {
    const threshold = RECOVERY_THRESHOLD_HOURS[group];
    const last = lastByGroup.get(group);
    if (last === undefined) {
      return {
        muscleGroup: group,
        label: MUSCLE_GROUP_LABELS[group],
        status: 'never' as const,
        lastTrainedAtMs: null,
        hoursSince: null,
        recoveryThresholdHours: threshold,
        hoursUntilRecovered: 0,
      };
    }

    const hoursSince = Math.max(0, (nowMs - last) / MS_PER_HOUR);
    const status: MuscleRecoveryStatus = sameLocalDay(last, nowMs)
      ? 'today'
      : hoursSince < threshold
        ? 'recovering'
        : 'recovered';

    return {
      muscleGroup: group,
      label: MUSCLE_GROUP_LABELS[group],
      status,
      lastTrainedAtMs: last,
      hoursSince,
      recoveryThresholdHours: threshold,
      hoursUntilRecovered:
        status === 'recovering' ? Math.max(0, threshold - hoursSince) : 0,
    };
  });
}

/** Ordem de exibição: menos recuperado primeiro (hoje, em recuperação, recuperado, nunca). */
export function sortMuscleRecoveryByLeastRecovered(
  recovery: MuscleRecovery[]
): MuscleRecovery[] {
  const rank: Record<MuscleRecoveryStatus, number> = {
    today: 0,
    recovering: 1,
    recovered: 2,
    never: 3,
  };
  return [...recovery].sort((a, b) => {
    const rankDiff = rank[a.status] - rank[b.status];
    if (rankDiff !== 0) return rankDiff;
    // Dentro de "em recuperação", quem demora mais para recuperar vem primeiro.
    if (a.status === 'recovering' && b.status === 'recovering') {
      return b.hoursUntilRecovered - a.hoursUntilRecovered;
    }
    return a.label.localeCompare(b.label, 'pt-BR');
  });
}

/** Grupos principais (músculo primário) dos exercícios de uma divisão, em ordem. */
export function getDivisionPrimaryMuscles(
  division: WorkoutDivision,
  resolveExercise: ExerciseResolver
): MuscleGroupId[] {
  const seen = new Set<MuscleGroupId>();
  const ordered: MuscleGroupId[] = [];
  for (const planEx of division.exercises || []) {
    const exercise = resolveExercise(planEx.exerciseId);
    if (!exercise) continue;
    if (!seen.has(exercise.primaryMuscleGroup)) {
      seen.add(exercise.primaryMuscleGroup);
      ordered.push(exercise.primaryMuscleGroup);
    }
  }
  return ordered;
}

/** Recuperação dos grupos principais de uma divisão que ainda não recuperaram. */
export function getRecoveringMusclesForDivision(
  division: WorkoutDivision,
  recovery: MuscleRecovery[],
  resolveExercise: ExerciseResolver
): MuscleRecovery[] {
  const primary = new Set(getDivisionPrimaryMuscles(division, resolveExercise));
  return recovery.filter(
    (r) => primary.has(r.muscleGroup) && (r.status === 'today' || r.status === 'recovering')
  );
}

/** "há 20h", "há 3 dias", "hoje às 14:30" — para exibir o último treino. */
export function formatLastTrainedAt(lastMs: number | null, nowMs: number = Date.now()): string {
  if (lastMs === null) return 'nunca treinado';
  const hours = Math.max(0, (nowMs - lastMs) / MS_PER_HOUR);
  if (hours < 1) return 'há menos de 1h';
  if (hours < 24) return `há ${Math.floor(hours)}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'há 1 dia';
  if (days < 7) return `há ${days} dias`;
  const weeks = Math.floor(days / 7);
  return weeks === 1 ? 'há 1 semana' : `há ${weeks} semanas`;
}

const WEEKDAY_LABELS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

export type TodayWorkoutKind = 'train' | 'rest' | 'done-today' | 'no-plan';

export interface TodayWorkoutSuggestion {
  kind: TodayWorkoutKind;
  /** Divisão a treinar (quando kind === 'train') ou a próxima (descanso/concluído). */
  division: WorkoutDivision | null;
  /** Motivo do descanso: 'preferred-day' (fora dos dias preferidos) ou 'goal-met' (meta atingida). */
  restReason?: 'preferred-day' | 'goal-met';
  /** Próximo dia de treino quando hoje é descanso por dia preferido. */
  nextTrainingDate: Date | null;
  nextTrainingWeekdayLabel: string | null;
  completedThisWeek: number;
  targetWorkoutsPerWeek: number;
  trainedToday: boolean;
}

function getMondayMs(nowMs: number): number {
  const d = new Date(nowMs);
  const dayOfWeek = (d.getDay() + 6) % 7; // Seg = 0
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dayOfWeek, 0, 0, 0, 0);
  return monday.getTime();
}

/**
 * Escolhe o treino do dia. Regras, nesta ordem:
 * 1. Sem ficha ativa ou sem divisões → 'no-plan'.
 * 2. Já treinou hoje (sessão concluída no dia) → 'done-today' (mostra a próxima divisão).
 * 3. Dias preferidos configurados e hoje não é um deles → 'rest' (preferred-day).
 * 4. Meta semanal já atingida → 'rest' (goal-met).
 * 5. Senão → 'train', com a próxima divisão da rotação: depois da última
 *    divisão concluída desta ficha (A → B → C → A...); sem histórico, a primeira.
 */
export function suggestTodayWorkout(args: {
  plan: WorkoutPlanItem | null;
  sessions: WorkoutSessionItem[];
  goalConfig?: WorkoutGoalConfig;
  defaultWeeklyTarget?: number;
  nowMs?: number;
}): TodayWorkoutSuggestion {
  const { plan, sessions, goalConfig } = args;
  const nowMs = args.nowMs ?? Date.now();
  const defaultTarget = args.defaultWeeklyTarget && args.defaultWeeklyTarget > 0 ? args.defaultWeeklyTarget : 3;

  const targetWorkoutsPerWeek =
    goalConfig?.isActive !== false &&
    goalConfig?.targetWorkoutsPerWeek &&
    goalConfig.targetWorkoutsPerWeek > 0
      ? goalConfig.targetWorkoutsPerWeek
      : defaultTarget;

  if (!plan || !Array.isArray(plan.divisions) || plan.divisions.length === 0) {
    return {
      kind: 'no-plan',
      division: null,
      nextTrainingDate: null,
      nextTrainingWeekdayLabel: null,
      completedThisWeek: 0,
      targetWorkoutsPerWeek,
      trainedToday: false,
    };
  }

  const valid = normalizeCompletedSessions(sessions, nowMs);
  const mondayMs = getMondayMs(nowMs);
  const completedThisWeek = valid.filter(
    (s) => new Date(s.startTime).getTime() >= mondayMs
  ).length;
  const trainedToday = valid.some((s) => sameLocalDay(new Date(s.startTime).getTime(), nowMs));

  // Próxima divisão da rotação, a partir da última concluída desta ficha.
  const planSessions = valid
    .filter((s) => s.workoutPlanId === plan.id)
    .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  let nextDivision: WorkoutDivision = plan.divisions[0];
  if (planSessions.length > 0) {
    const lastDivisionId = planSessions[0].divisionId;
    const lastIndex = plan.divisions.findIndex((d) => d.id === lastDivisionId);
    if (lastIndex >= 0) {
      nextDivision = plan.divisions[(lastIndex + 1) % plan.divisions.length];
    }
  }

  if (trainedToday) {
    return {
      kind: 'done-today',
      division: nextDivision,
      nextTrainingDate: null,
      nextTrainingWeekdayLabel: null,
      completedThisWeek,
      targetWorkoutsPerWeek,
      trainedToday: true,
    };
  }

  const preferredDays = Array.isArray(goalConfig?.preferredDays)
    ? goalConfig.preferredDays.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
    : [];
  const todayDay = new Date(nowMs).getDay();
  if (preferredDays.length > 0 && !preferredDays.includes(todayDay)) {
    // Próximo dia preferido (nesta semana ou na próxima).
    let nextDate: Date | null = null;
    for (let offset = 1; offset <= 7; offset++) {
      const candidate = new Date(nowMs + offset * 24 * 60 * 60 * 1000);
      if (preferredDays.includes(candidate.getDay())) {
        nextDate = candidate;
        break;
      }
    }
    return {
      kind: 'rest',
      division: nextDivision,
      restReason: 'preferred-day',
      nextTrainingDate: nextDate,
      nextTrainingWeekdayLabel: nextDate ? WEEKDAY_LABELS[nextDate.getDay()] : null,
      completedThisWeek,
      targetWorkoutsPerWeek,
      trainedToday: false,
    };
  }

  if (completedThisWeek >= targetWorkoutsPerWeek) {
    return {
      kind: 'rest',
      division: nextDivision,
      restReason: 'goal-met',
      nextTrainingDate: null,
      nextTrainingWeekdayLabel: null,
      completedThisWeek,
      targetWorkoutsPerWeek,
      trainedToday: false,
    };
  }

  return {
    kind: 'train',
    division: nextDivision,
    nextTrainingDate: null,
    nextTrainingWeekdayLabel: null,
    completedThisWeek,
    targetWorkoutsPerWeek,
    trainedToday: false,
  };
}
