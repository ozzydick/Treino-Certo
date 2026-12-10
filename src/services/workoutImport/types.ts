/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Importação de ficha de treino.
 *
 * Tipos do fluxo de importação. Todo o processamento acontece no aparelho:
 * nenhum arquivo é enviado a nenhum servidor.
 */

import type { WorkoutPlanItem } from '../../types';

export type ImportSourceKind = 'pdf-texto' | 'pdf-ocr' | 'imagem-ocr' | 'csv' | 'txt' | 'json';

export interface MatchCandidate {
  exerciseId: string;
  exerciseName: string;
  score: number;
}

export type ParsedExerciseStatus = 'matched' | 'ambiguous' | 'unmatched';

export interface ParsedExercise {
  /** Identificador local da linha na prévia (não é o id do catálogo). */
  rowId: string;
  /** Nome do exercício como estava no arquivo. */
  rawName: string;
  /** Nome exibido/editável na prévia. */
  name: string;
  prescribedSets: number;
  prescribedReps: string;
  prescribedWeightKg?: number;
  restIntervalSeconds: number;
  instructorNotes?: string;
  /** Exercício do catálogo casado (quando houver). */
  matchedExerciseId?: string;
  matchScore?: number;
  matchCandidates: MatchCandidate[];
  status: ParsedExerciseStatus;
}

export interface ParsedDivision {
  id: string;
  name: string;
  muscleFocus: string;
  exercises: ParsedExercise[];
}

export interface ParsedWorkoutPlan {
  name: string;
  divisions: ParsedDivision[];
  source: ImportSourceKind;
  /** Nome do arquivo de origem, para referência. */
  sourceFileName: string;
  warnings: string[];
}

export interface ImportProgress {
  stage: string;
  percent: number;
}

export type ImportProgressCallback = (progress: ImportProgress) => void;

/** Formato próprio de exportação/importação JSON de uma ficha. */
export interface ExportedWorkoutPlanJson {
  app: 'treino-certo';
  kind: 'workout-plan';
  version: 1;
  exportedAt: string;
  plan: WorkoutPlanItem;
}
