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
 *
 * Correção (10/12/2026): o OCR trabalha só com bytes/imagens já em memória
 * — nunca relê o File. O worker do tesseract é criado UMA vez por importação
 * e reutilizado em todas as páginas do PDF (antes era um worker novo por
 * página, com download de modelo a cada vez). O PDF é renderizado a partir
 * do documento já aberto (ver pdfText.ts).
 */

import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { Worker } from 'tesseract.js';
import type { ImportProgressCallback } from './types';
import { bytesToBlob } from './fileReading';
import { countPdfPages, renderPdfPageToDataUrl } from './pdfText';

export interface OcrResult {
  text: string;
  pageCount: number;
}

async function createOcrWorker(
  onProgress?: ImportProgressCallback,
  basePercent = 0,
  percentSpan = 100
): Promise<Worker> {
  const tesseract = await import('tesseract.js');
  return tesseract.createWorker('por', 1, {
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
}

async function recognizeWithWorker(
  worker: Worker,
  image: string | Blob
): Promise<string> {
  const { data } = await worker.recognize(image);
  return data.text || '';
}

/** OCR de uma imagem (JPG/PNG/WEBP) a partir dos bytes já lidos em memória. */
export async function ocrImageFile(
  data: ArrayBuffer,
  mimeType?: string,
  onProgress?: ImportProgressCallback
): Promise<OcrResult> {
  onProgress?.({ stage: 'Preparando OCR (primeira vez baixa o modelo de português)…', percent: 5 });
  const worker = await createOcrWorker(onProgress, 5, 90);
  try {
    const text = await recognizeWithWorker(worker, bytesToBlob(data, mimeType));
    return { text, pageCount: 1 };
  } finally {
    await worker.terminate();
  }
}

/**
 * OCR de um PDF escaneado a partir do documento já aberto: renderiza cada
 * página do mesmo documento e reconhece o texto, com um único worker.
 */
export async function ocrPdfFile(
  pdf: PDFDocumentProxy,
  onProgress?: ImportProgressCallback
): Promise<OcrResult> {
  const pageCount = countPdfPages(pdf);
  // Sem callback de progresso fino aqui: o estágio por página já é informado
  // abaixo; o logger do worker reiniciaria o percentual a cada página.
  const worker = await createOcrWorker();
  try {
    const pages: string[] = [];
    for (let pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
      onProgress?.({
        stage: `OCR — página ${pageNumber} de ${pageCount} (primeira vez baixa o modelo de português)…`,
        percent: Math.round(((pageNumber - 1) / pageCount) * 90),
      });
      const imageDataUrl = await renderPdfPageToDataUrl(pdf, pageNumber);
      const pageText = await recognizeWithWorker(worker, imageDataUrl);
      pages.push(pageText);
    }
    return { text: pages.join('\n'), pageCount };
  } finally {
    await worker.terminate();
  }
}
