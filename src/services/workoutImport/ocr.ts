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
 *
 * CP18: antes de criar o worker, ensureOcrAvailable() verifica se o aparelho
 * está offline e o modelo ainda não está em cache — nesse caso avisa de
 * imediato, em vez de deixar o usuário esperar o download falhar.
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

/**
 * CP18 — mensagem exibida quando o OCR é necessário mas o aparelho está
 * offline e o modelo ainda não foi baixado. É lançada ANTES de qualquer
 * tentativa de download, para o usuário não esperar o download falhar.
 */
export const OCR_OFFLINE_ERROR_MESSAGE =
  'A primeira importação por foto precisa de internet: o modelo de português do OCR (~12 MB) ainda não foi baixado neste aparelho. Conecte-se à internet e tente novamente — ou importe um PDF com texto, que funciona offline.';

/**
 * CP18 — verifica, sem baixar nada, se o modelo/worker do tesseract já
 * está no cache do navegador (Cache Storage). Melhor esforço: qualquer
 * falha de leitura do cache é tratada como "não está em cache".
 */
export async function isOcrModelCached(): Promise<boolean> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return false;
    const cacheNames = await window.caches.keys();
    for (const name of cacheNames) {
      const cache = await window.caches.open(name);
      const requests = await cache.keys();
      if (
        requests.some((request) =>
          /tesseract|traineddata|por\.traineddata|\.onnx/i.test(request.url)
        )
      ) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * CP18 — checa antes de iniciar o OCR: se o aparelho está offline e o
 * modelo ainda não está em cache, lança o erro amigável de imediato.
 * Quando online, ou com o modelo já em cache, não faz nada (o OCR segue
 * o fluxo normal e funciona offline nas próximas vezes).
 *
 * `overrides` existe só para teste (em Node não há navigator/caches):
 * permite simular offline com/sem modelo em cache.
 */
export async function ensureOcrAvailable(overrides?: {
  isOnline?: boolean;
  modelCached?: boolean;
}): Promise<void> {
  const isOnline =
    overrides?.isOnline ??
    (typeof navigator !== 'undefined' ? navigator.onLine !== false : true);
  if (!isOnline) {
    const cached = overrides?.modelCached ?? (await isOcrModelCached());
    if (!cached) {
      throw new Error(OCR_OFFLINE_ERROR_MESSAGE);
    }
  }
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
  await ensureOcrAvailable();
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
  await ensureOcrAvailable();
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
