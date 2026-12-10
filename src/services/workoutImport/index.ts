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
 *
 * Correção (10/12/2026): o arquivo é lido UMA ÚNICA VEZ, em memória, antes
 * de qualquer outro await — `importWorkoutFile` lê os bytes primeiro e
 * `importWorkoutFileFromBytes` recebe os bytes já lidos (o modal lê na hora
 * de selecionar, antes de esperar o catálogo). Nenhuma etapa abaixo relê o
 * File: PDF abre o documento uma vez e o reutiliza para texto e OCR.
 */

import type { ExerciseItem } from '../../types';
import { matchExerciseName } from './matcher';
import {
  bytesToText,
  humanizeImportError,
  readFileBytes,
} from './fileReading';
import {
  parseWorkoutCsv,
  parseWorkoutJson,
  parseWorkoutText,
} from './parser';
import { extractPdfTextFromDocument, openPdfDocument } from './pdfText';
import { ocrImageFile, ocrPdfFile } from './ocr';
import type {
  ImportProgressCallback,
  ImportSourceKind,
  ParsedWorkoutPlan,
} from './types';

export { buildWorkoutPlanItem, exportWorkoutPlanJson } from './parser';
export { humanizeImportError, readFileBytes } from './fileReading';
export type { ParsedWorkoutPlan, ParsedDivision, ParsedExercise } from './types';

export type ImportFileKind = 'pdf' | 'image' | 'csv' | 'txt' | 'json';

export interface ImportFileInfo {
  name: string;
  type?: string;
}

export function detectFileKind(file: ImportFileInfo): ImportFileKind | null {
  const name = file.name.toLowerCase();
  if (name.endsWith('.pdf')) return 'pdf';
  if (/\.(jpe?g|png|webp)$/.test(name)) return 'image';
  if (name.endsWith('.csv')) return 'csv';
  if (name.endsWith('.txt')) return 'txt';
  if (name.endsWith('.json')) return 'json';
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type?.startsWith('image/')) return 'image';
  if (file.type === 'text/csv') return 'csv';
  if (file.type === 'application/json') return 'json';
  if (file.type?.startsWith('text/')) return 'txt';
  return null;
}

/** Um PDF é considerado "escaneado" quando quase não tem texto embutido. */
const MIN_MEANINGFUL_TEXT_CHARS = 40;

/**
 * Importa a partir dos bytes já lidos em memória. É o caminho usado pelo
 * modal, que lê o arquivo na hora de selecionar, antes de esperar o
 * catálogo — assim a referência ao arquivo não precisa sobreviver a nenhum
 * await.
 */
export async function importWorkoutFileFromBytes(
  bytes: ArrayBuffer,
  file: ImportFileInfo,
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
    return parseWorkoutJson(bytesToText(bytes), catalog, {
      source: 'json',
      sourceFileName: file.name,
      planName,
    });
  }

  if (kind === 'csv') {
    onProgress?.({ stage: 'Lendo arquivo CSV…', percent: 30 });
    return parseWorkoutCsv(bytesToText(bytes), catalog, {
      source: 'csv',
      sourceFileName: file.name,
      planName,
    });
  }

  if (kind === 'txt') {
    onProgress?.({ stage: 'Lendo arquivo de texto…', percent: 30 });
    return parseWorkoutText(bytesToText(bytes), catalog, {
      source: 'txt',
      sourceFileName: file.name,
      planName,
    });
  }

  if (kind === 'image') {
    const result = await ocrImageFile(bytes, file.type, onProgress);
    return parseWorkoutText(result.text, catalog, {
      source: 'imagem-ocr',
      sourceFileName: file.name,
      planName,
    });
  }

  // PDF: abre o documento UMA vez; texto embutido primeiro; escaneado cai
  // para OCR nas páginas do MESMO documento já aberto.
  onProgress?.({ stage: 'Carregando leitor de PDF…', percent: 10 });
  const pdf = await openPdfDocument(bytes);
  try {
    const pdfText = await extractPdfTextFromDocument(pdf, onProgress);
    if (pdfText.meaningfulLength >= MIN_MEANINGFUL_TEXT_CHARS) {
      return parseWorkoutText(pdfText.text, catalog, {
        source: 'pdf-texto',
        sourceFileName: file.name,
        planName,
      });
    }
    onProgress?.({ stage: 'PDF sem texto — usando OCR nas páginas…', percent: 60 });
    const ocrResult = await ocrPdfFile(pdf, onProgress);
    const parsed = parseWorkoutText(ocrResult.text, catalog, {
      source: 'pdf-ocr',
      sourceFileName: file.name,
      planName,
    });
    parsed.warnings.unshift(
      'Este PDF é escaneado (sem texto). O texto foi lido por OCR e pode conter erros — confira cada exercício na prévia.'
    );
    return parsed;
  } finally {
    await pdf.destroy();
  }
}

/**
 * Importa a partir de um File/Blob. Lê os bytes UMA ÚNICA VEZ, como
 * primeira coisa — antes de qualquer outro await — e delega para
 * `importWorkoutFileFromBytes`.
 */
export async function importWorkoutFile(
  file: File | Blob & ImportFileInfo,
  catalog: readonly ExerciseItem[],
  onProgress?: ImportProgressCallback
): Promise<ParsedWorkoutPlan> {
  try {
    const bytes = await readFileBytes(file);
    return await importWorkoutFileFromBytes(bytes, file, catalog, onProgress);
  } catch (error) {
    throw new Error(humanizeImportError(error));
  }
}

/** Reaproveita o casamento para a prévia (troca manual de exercício). */
export function findExerciseCandidates(
  rawName: string,
  catalog: readonly ExerciseItem[]
) {
  return matchExerciseName(rawName, catalog);
}

export type { ImportSourceKind };
