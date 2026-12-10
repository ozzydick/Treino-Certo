/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP15 — Recordes pessoais e progressão de carga.
 *
 * Regra de progressão (sugestão, nunca imposição — o usuário pode ignorar):
 * compara a ÚLTIMA sessão concluída do exercício com a prescrição atual
 * (séries e repetições-alvo = primeiro número do intervalo, ex.: "10-12" → 10).
 *
 * - Completou TODAS as séries de trabalho com as repetições-alvo ou mais:
 *   aumentar a carga. Incremento: +2,5 kg para cargas < 40 kg, +5 kg para
 *   cargas >= 40 kg (passo típico das anilhas/halteres da academia).
 * - Completou todas as séries, mas ficou abaixo das reps-alvo em alguma:
 *   manter a mesma carga e tentar fechar as repetições.
 * - Completou pelo menos metade das séries, mas não todas: manter a carga.
 * - Completou menos da metade das séries: reduzir 2,5 kg (mínimo 0).
 * - Exercício com peso corporal (carga 0 em todas as séries): progride em
 *   repetições — completou tudo → mirar +1 repetição por série.
 *
 * Séries de aquecimento, séries puladas e séries não concluídas NÃO contam.
 * Sessões incompletas/descartadas e sessões futuras também não entram.
 */

import { WorkoutSessionItem, WorkoutSessionSetLog } from '../types';
import { estimateOneRepMax } from './workoutProgress';

export { estimateOneRepMax };

export interface LastExercisePerformance {
  sessionId: string;
  date: string;
  /** Séries de trabalho concluídas da última sessão (ordem original). */
  sets: WorkoutSessionSetLog[];
  maxWeightKg: number;
  totalSets: number;
  completedSets: number;
}

/** Primeiro número do intervalo de repetições ("10-12" → 10; "12" → 12). */
export function parseTargetReps(prescribedReps: string | undefined): number {
  const match = (prescribedReps || '').match(/\d+/);
  const value = match ? parseInt(match[0], 10) : 0;
  return Number.isFinite(value) && value > 0 ? value : 10;
}

const isWorkingSet = (set: WorkoutSessionSetLog): boolean =>
  set.setType !== 'warmup';

const isValidCompletedSet = (set: WorkoutSessionSetLog): boolean =>
  set.completed && Number.isFinite(set.actualWeightKg) && set.actualWeightKg >= 0 &&
  Number.isFinite(set.actualReps) && set.actualReps > 0;

/**
 * Último desempenho do exercício em sessões concluídas.
 * Desduplica por ID de sessão e ignora sessões futuras.
 */
export function getLastExercisePerformance(
  sessions: WorkoutSessionItem[],
  exerciseId: string,
  nowMs: number = Date.now()
): LastExercisePerformance | null {
  const seen = new Set<string>();
  const valid: WorkoutSessionItem[] = [];
  for (const s of sessions) {
    if (!s.isCompleted || !s.id || seen.has(s.id)) continue;
    seen.add(s.id);
    const time = new Date(s.startTime).getTime();
    if (Number.isFinite(time) && time <= nowMs) valid.push(s);
  }
  const ordered = valid.sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

  for (const session of ordered) {
    const log = (session.exerciseLogs || []).find((ex) => ex.exerciseId === exerciseId && !ex.skipped);
    if (!log || !log.sets) continue;
    const workingSets = log.sets.filter(isWorkingSet);
    const completed = workingSets.filter(isValidCompletedSet);
    if (completed.length === 0) continue;
    return {
      sessionId: session.id,
      date: session.endTime || session.startTime,
      sets: completed,
      maxWeightKg: Math.max(...completed.map((s) => s.actualWeightKg)),
      totalSets: workingSets.length,
      completedSets: completed.length,
    };
  }
  return null;
}

export type LoadSuggestionKind = 'increase' | 'keep' | 'decrease' | 'reps';

export interface LoadSuggestion {
  kind: LoadSuggestionKind;
  /** Carga sugerida em kg (quando kind é increase/keep/decrease). */
  suggestedWeightKg?: number;
  /** Repetições-alvo sugeridas por série (só para peso corporal). */
  suggestedReps?: number;
  /** Motivo em português, exibido na tela. */
  reason: string;
  /** Data da última sessão usada na comparação. */
  basedOnDate: string;
}

export interface SuggestNextLoadInput {
  last: LastExercisePerformance;
  prescribedSets: number;
  prescribedReps: string;
  prescribedWeightKg?: number;
}

export function suggestNextLoad(input: SuggestNextLoadInput): LoadSuggestion {
  const { last, prescribedSets, prescribedReps } = input;
  const targetReps = parseTargetReps(prescribedReps);
  const totalSets = Math.max(1, prescribedSets || last.totalSets);
  const allCompleted = last.completedSets >= totalSets;
  const completedAllReps = last.sets.every((s) => s.actualReps >= targetReps);
  const dateLabel = new Date(last.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  const isBodyweight = last.maxWeightKg <= 0;

  if (isBodyweight) {
    if (allCompleted && completedAllReps) {
      return {
        kind: 'reps',
        suggestedReps: targetReps + 1,
        reason: `Você completou ${last.completedSets}/${totalSets} séries com ${targetReps} reps no último treino (${dateLabel}). Tente ${targetReps + 1} reps por série.`,
        basedOnDate: last.date,
      };
    }
    return {
      kind: 'keep',
      suggestedReps: targetReps,
      reason: `Último treino (${dateLabel}): ${last.completedSets}/${totalSets} séries concluídas. Mantenha ${targetReps} reps por série e tente fechar todas.`,
      basedOnDate: last.date,
    };
  }

  const baseWeight = last.maxWeightKg;
  if (allCompleted && completedAllReps) {
    const increment = baseWeight >= 40 ? 5 : 2.5;
    const suggested = Math.round((baseWeight + increment) * 2) / 2;
    return {
      kind: 'increase',
      suggestedWeightKg: suggested,
      reason: `Você completou ${last.completedSets}/${totalSets} séries com ${targetReps} reps a ${baseWeight.toLocaleString('pt-BR')} kg no último treino (${dateLabel}). Tente ${suggested.toLocaleString('pt-BR')} kg — novo recorde pessoal se fechar.`,
      basedOnDate: last.date,
    };
  }
  if (allCompleted) {
    return {
      kind: 'keep',
      suggestedWeightKg: baseWeight,
      reason: `Último treino (${dateLabel}): ${last.completedSets}/${totalSets} séries, mas faltaram repetições. Mantenha ${baseWeight.toLocaleString('pt-BR')} kg e tente fechar ${targetReps} reps em todas as séries.`,
      basedOnDate: last.date,
    };
  }
  if (last.completedSets * 2 >= totalSets) {
    return {
      kind: 'keep',
      suggestedWeightKg: baseWeight,
      reason: `Último treino (${dateLabel}): ${last.completedSets}/${totalSets} séries concluídas. Mantenha ${baseWeight.toLocaleString('pt-BR')} kg até completar todas as séries.`,
      basedOnDate: last.date,
    };
  }
  const suggested = Math.max(0, Math.round((baseWeight - 2.5) * 2) / 2);
  return {
    kind: 'decrease',
    suggestedWeightKg: suggested,
    reason: `Último treino (${dateLabel}): só ${last.completedSets}/${totalSets} séries concluídas. Reduza para ${suggested.toLocaleString('pt-BR')} kg para fechar as séries com boa técnica.`,
    basedOnDate: last.date,
  };
}
