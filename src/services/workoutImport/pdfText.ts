/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Extração de texto de PDF (pdfjs-dist, carregado sob demanda).
 *
 * O pdfjs-dist NÃO entra no bundle inicial: só é baixado quando o usuário
 * importa um PDF. O worker é resolvido pelo Vite a partir do pacote instalado.
 */

import type { ImportProgressCallback } from './types';

export interface PdfTextResult {
  text: string;
  pageCount: number;
  /** Texto aproveitável (linhas com conteúdo real, não só espaços). */
  meaningfulLength: number;
}

export async function extractPdfText(
  file: File | Blob,
  onProgress?: ImportProgressCallback
): Promise<PdfTextResult> {
  onProgress?.({ stage: 'Carregando leitor de PDF…', percent: 10 });
  const pdfjsLib = await import('pdfjs-dist');
  // O worker é empacotado pelo Vite a partir do pdfjs-dist instalado.
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();

  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    onProgress?.({
      stage: `Lendo texto do PDF — página ${pageNumber} de ${pdf.numPages}…`,
      percent: 10 + Math.round((pageNumber / pdf.numPages) * 50),
    });
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    pages.push(pageText);
  }
  const text = pages.join('\n');
  const meaningfulLength = text.replace(/[^A-Za-zÀ-ÿ0-9]/g, '').length;
  return { text, pageCount: pdf.numPages, meaningfulLength };
}

/** Renderiza uma página do PDF em imagem (para OCR de PDF escaneado). */
export async function renderPdfPageToDataUrl(
  file: File | Blob,
  pageNumber: number,
  scale = 2
): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Não foi possível renderizar a página do PDF para OCR.');
  await page.render({ canvasContext: context, viewport }).promise;
  return canvas.toDataURL('image/png');
}

export async function countPdfPages(file: File | Blob): Promise<number> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  return pdf.numPages;
}
