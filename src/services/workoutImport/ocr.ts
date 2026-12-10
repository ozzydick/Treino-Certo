/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — OCR de PDF escaneado/foto e de imagens (tesseract.js, sob demanda).
 *
 * Limitação conhecida e documentada: o tesseract.js carrega o worker e o
 * modelo de português ("por", ~12 MB) de CDN na PRIMEIRA vez que o OCR é
 * usado — ou seja, a primeira importação por OCR precisa de internet. Depois
 * disso o navegador guarda os arquivos em cache e as próximas importações
 * funcionam offline. O restante do app (PDF com texto, CSV, TXT, JSON e
 * toda a navegação) continua 100% offline. O OCR nunca é carregado se o
 * arquivo não precisar dele, e nunca é carregado no boot do app.
 */

import type { ImportProgressCallback } from './types';
import { countPdfPages, renderPdfPageToDataUrl } from './pdfText';

export interface OcrResult {
  text: string;
  pageCount: number;
}

async function recognizeImage(
  image: string | File | Blob,
  onProgress?: ImportProgressCallback,
  basePercent = 0,
  percentSpan = 100
): Promise<string> {
  const tesseract = await import('tesseract.js');
  const worker = await tesseract.createWorker('por', 1, {
    logger: (message) => {
      if (message.status === 'recognizing text' && typeof message.progress === 'number') {
        onProgress?.({
          stage: 'Lendo a imagem (OCR)…',
          percent: Math.min(
            99,
            Math.round(basePercent + message.progress * percentSpan)
          ),
        });
      }
    },
  });
  try {
    const { data } = await worker.recognize(image);
    return data.text || '';
  } finally {
    await worker.terminate();
  }
}

/** OCR de uma imagem (JPG/PNG/WEBP). */
export async function ocrImageFile(
  file: File | Blob,
  onProgress?: ImportProgressCallback
): Promise<OcrResult> {
  onProgress?.({ stage: 'Preparando OCR (primeira vez baixa o modelo de português)…', percent: 5 });
  const text = await recognizeImage(file, onProgress, 5, 90);
  return { text, pageCount: 1 };
}

/** OCR de um PDF escaneado: renderiza cada página e reconhece o texto. */
export async function ocrPdfFile(
  file: File | Blob,
  onProgress?: ImportProgressCallback
): Promise<OcrResult> {
  const pageCount = await countPdfPages(file);
  const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
    onProgress?.({
      stage: `OCR — página ${pageNumber} de ${pageCount} (primeira vez baixa o modelo de português)…`,
      percent: Math.round(((pageNumber - 1) / pageCount) * 90),
    });
    const imageDataUrl = await renderPdfPageToDataUrl(file, pageNumber);
    const pageText = await recognizeImage(
      imageDataUrl,
      onProgress,
      ((pageNumber - 1) / pageCount) * 90,
      90 / pageCount
    );
    pages.push(pageText);
  }
  return { text: pages.join('\n'), pageCount };
}
