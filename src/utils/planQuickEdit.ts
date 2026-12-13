/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP16 — Edição rápida de um exercício da ficha.
 *
 * Lógica pura (sem React): atualiza séries/reps/carga/descanso de um
 * exercício de uma divisão, devolvendo uma NOVA ficha (sem mutar a
 * original). A tela usa o resultado com savePlan do WorkoutContext.
 */

import type { WorkoutPlanExercise, WorkoutPlanItem } from '../types';

export interface QuickEditPatch {
  /** Nota livre do exercício (ex.: acessório usado: Barra V, triângulo). */
  instructorNotes?: string;
  prescribedSets?: number;
  prescribedReps?: string;
  prescribedWeightKg?: number;
  restIntervalSeconds?: number;
}

export interface QuickEditDraft {
  /** Nota livre do exercício (acessório, pegada, variação). */
  note?: string;
  sets: number;
  reps: string;
  /** Texto do campo ('' = sem carga definida). */
  weight: string;
  rest: number;
}

/** Valores aceitos para a edição rápida; fora deles, o valor é ajustado. */
export function clampQuickEditDraft(draft: QuickEditDraft): {
  note: string | undefined;
  sets: number;
  reps: string;
  weightKg: number | undefined;
  rest: number;
} {
  const sets = Math.min(20, Math.max(1, Math.floor(draft.sets) || 1));
  const reps = draft.reps.trim() || '10-12';
  const parsedWeight = draft.weight.trim() === '' ? undefined : parseFloat(draft.weight);
  const weightKg =
    parsedWeight === undefined || Number.isNaN(parsedWeight)
      ? undefined
      : Math.max(0, parsedWeight);
  const rest = Math.min(600, Math.max(0, Math.floor(draft.rest) || 0));
  const note = draft.note?.trim() ? draft.note.trim() : undefined;
  return { note, sets, reps, weightKg, rest };
}

/** Mensagem de erro em português, ou null quando o rascunho é válido. */
export function validateQuickEditDraft(draft: QuickEditDraft): string | null {
  if (!draft.reps.trim()) return 'Informe as repetições (ex.: 10-12).';
  if (draft.sets < 1 || draft.sets > 20) return 'Séries deve ser entre 1 e 20.';
  if (draft.rest < 0 || draft.rest > 600) return 'Descanso deve ser entre 0 e 600 segundos.';
  const weight = draft.weight.trim();
  if (weight !== '' && (Number.isNaN(parseFloat(weight)) || parseFloat(weight) < 0)) {
    return 'Carga deve ser um número maior ou igual a 0, ou ficar em branco.';
  }
  return null;
}

/**
 * Devolve uma cópia da ficha com o exercício atualizado, ou null quando
 * a divisão ou o exercício não existe. Não altera a ficha original.
 */
export function updatePlanExercisePrescription(
  plan: WorkoutPlanItem,
  divisionId: string,
  exerciseId: string,
  patch: QuickEditPatch
): WorkoutPlanItem | null {
  const divisionIndex = plan.divisions.findIndex((d) => d.id === divisionId);
  if (divisionIndex < 0) return null;
  const division = plan.divisions[divisionIndex];
  const exerciseIndex = division.exercises.findIndex((e) => e.id === exerciseId);
  if (exerciseIndex < 0) return null;

  const updatedExercise: WorkoutPlanExercise = {
    ...division.exercises[exerciseIndex],
    ...('instructorNotes' in patch ? { instructorNotes: patch.instructorNotes } : {}),
    ...(patch.prescribedSets !== undefined ? { prescribedSets: patch.prescribedSets } : {}),
    ...(patch.prescribedReps !== undefined ? { prescribedReps: patch.prescribedReps } : {}),
    ...(patch.prescribedWeightKg !== undefined
      ? { prescribedWeightKg: patch.prescribedWeightKg }
      : {}),
    ...(patch.restIntervalSeconds !== undefined
      ? { restIntervalSeconds: patch.restIntervalSeconds }
      : {}),
  };

  const updatedExercises = [...division.exercises];
  updatedExercises[exerciseIndex] = updatedExercise;

  const updatedDivisions = [...plan.divisions];
  updatedDivisions[divisionIndex] = { ...division, exercises: updatedExercises };

  return {
    ...plan,
    divisions: updatedDivisions,
    updatedAt: new Date().toISOString(),
  };
}
