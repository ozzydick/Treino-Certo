/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Orquestrador da importação de ficha.
 *
 * Decide como ler cada arquivo, 100% no aparelho:
 * - .json → parse direto (formato próprio, ficha simplificada ou backup do app)
 * - .csv / .txt → texto direto
 * - .pdf → tenta texto embutido; se o PDF for escaneado (sem texto) cai para OCR
 * - .jpg/.jpeg/.png/.webp → OCR
 *
 * O OCR só é acionado quando necessário e avisa que a primeira vez precisa
 * de internet para baixar o modelo de português (ver ocr.ts).
 */

import type { ExerciseItem } from '../../types';
import { matchExerciseName } from './matcher';
import {
  parseWorkoutCsv,
  parseWorkoutJson,
  parseWorkoutText,
} from './parser';
import { extractPdfText } from './pdfText';
import { ocrImageFile, ocrPdfFile } from './ocr';
import type {
  ImportProgressCallback,
  ImportSourceKind,
  ParsedWorkoutPlan,
} from './types';

export { buildWorkoutPlanItem, exportWorkoutPlanJson } from './parser';
export type { ParsedWorkoutPlan, ParsedDivision, ParsedExercise } from './types';

export type ImportFileKind = 'pdf' | 'image' | 'csv' | 'txt' | 'json';

export function detectFileKind(file: File): ImportFileKind | null {
  const name = file.name.toLowerCase();
  if (name.endsWith('.pdf')) return 'pdf';
  if (/\.(jpe?g|png|webp)$/.test(name)) return 'image';
  if (name.endsWith('.csv')) return 'csv';
  if (name.endsWith('.txt')) return 'txt';
  if (name.endsWith('.json')) return 'json';
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type.startsWith('image/')) return 'image';
  if (file.type === 'text/csv') return 'csv';
  if (file.type === 'application/json') return 'json';
  if (file.type.startsWith('text/')) return 'txt';
  return null;
}

/** Um PDF é considerado "escaneado" quando quase não tem texto embutido. */
const MIN_MEANINGFUL_TEXT_CHARS = 40;

export async function importWorkoutFile(
  file: File,
  catalog: readonly ExerciseItem[],
  onProgress?: ImportProgressCallback
): Promise<ParsedWorkoutPlan> {
  const kind = detectFileKind(file);
  if (!kind) {
    throw new Error(
      'Formato não suportado. Use PDF, JPG, PNG, WEBP, CSV, TXT ou JSON.'
    );
  }

  const planName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Ficha importada';

  if (kind === 'json') {
    onProgress?.({ stage: 'Lendo arquivo JSON…', percent: 30 });
    const text = await file.text();
    return parseWorkoutJson(text, catalog, {
      source: 'json',
      sourceFileName: file.name,
      planName,
    });
  }

  if (kind === 'csv') {
    onProgress?.({ stage: 'Lendo arquivo CSV…', percent: 30 });
    const text = await file.text();
    return parseWorkoutCsv(text, catalog, {
      source: 'csv',
      sourceFileName: file.name,
      planName,
    });
  }

  if (kind === 'txt') {
    onProgress?.({ stage: 'Lendo arquivo de texto…', percent: 30 });
    const text = await file.text();
    return parseWorkoutText(text, catalog, {
      source: 'txt',
      sourceFileName: file.name,
      planName,
    });
  }

  if (kind === 'image') {
    const result = await ocrImageFile(file, onProgress);
    return parseWorkoutText(result.text, catalog, {
      source: 'imagem-ocr',
      sourceFileName: file.name,
      planName,
    });
  }

  // PDF: texto embutido primeiro; escaneado cai para OCR por página.
  const pdfText = await extractPdfText(file, onProgress);
  if (pdfText.meaningfulLength >= MIN_MEANINGFUL_TEXT_CHARS) {
    return parseWorkoutText(pdfText.text, catalog, {
      source: 'pdf-texto',
      sourceFileName: file.name,
      planName,
    });
  }
  onProgress?.({ stage: 'PDF sem texto — usando OCR nas páginas…', percent: 60 });
  const ocrResult = await ocrPdfFile(file, onProgress);
  const parsed = parseWorkoutText(ocrResult.text, catalog, {
    source: 'pdf-ocr',
    sourceFileName: file.name,
    planName,
  });
  parsed.warnings.unshift(
    'Este PDF é escaneado (sem texto). O texto foi lido por OCR e pode conter erros — confira cada exercício na prévia.'
  );
  return parsed;
}

/** Reaproveita o casamento para a prévia (troca manual de exercício). */
export function findExerciseCandidates(
  rawName: string,
  catalog: readonly ExerciseItem[]
) {
  return matchExerciseName(rawName, catalog);
}

export type { ImportSourceKind };
