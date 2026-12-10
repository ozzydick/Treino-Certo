/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Extração de texto de PDF (pdfjs-dist, carregado sob demanda).
 *
 * O pdfjs-dist NÃO entra no bundle inicial: só é baixado quando o usuário
 * importa um PDF. O worker é resolvido pelo Vite a partir do pacote instalado.
 *
 * Correção (10/12/2026): o documento PDF é aberto UMA ÚNICA VEZ a partir dos
 * bytes já lidos em memória (ver fileReading.ts) e REUTILIZADO para extrair
 * texto e renderizar páginas para OCR. Antes, cada função relia o File
 * (`file.arrayBuffer()` + `getDocument`) — para um PDF escaneado eram
 * 2 + N leituras — e a referência ao arquivo podia expirar no Android
 * (NotReadableError). Nenhuma função aqui relê o arquivo.
 */

import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { ImportProgressCallback } from './types';

export interface PdfTextResult {
  text: string;
  pageCount: number;
  /** Texto aproveitável (linhas com conteúdo real, não só espaços). */
  meaningfulLength: number;
}

async function loadPdfjs() {
  const pdfjsLib = await import('pdfjs-dist');
  // O worker é empacotado pelo Vite a partir do pdfjs-dist instalado.
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
  return pdfjsLib;
}

/**
 * Abre o PDF a partir dos bytes já lidos em memória. O chamador é dono do
 * documento e deve destruí-lo (`await pdf.destroy()`) ao terminar.
 */
export async function openPdfDocument(data: ArrayBuffer): Promise<PDFDocumentProxy> {
  const pdfjsLib = await loadPdfjs();
  return pdfjsLib.getDocument({ data }).promise;
}

/** Extrai o texto de todas as páginas de um documento já aberto. */
export async function extractPdfTextFromDocument(
  pdf: PDFDocumentProxy,
  onProgress?: ImportProgressCallback
): Promise<PdfTextResult> {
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

/**
 * Extrai o texto de um PDF a partir dos bytes em memória (abre o documento,
 * extrai e destrói). Para fluxo com OCR na sequência, prefira
 * `openPdfDocument` + `extractPdfTextFromDocument` para reutilizar o documento.
 */
export async function extractPdfText(
  data: ArrayBuffer,
  onProgress?: ImportProgressCallback
): Promise<PdfTextResult> {
  onProgress?.({ stage: 'Carregando leitor de PDF…', percent: 10 });
  const pdf = await openPdfDocument(data);
  try {
    return await extractPdfTextFromDocument(pdf, onProgress);
  } finally {
    await pdf.destroy();
  }
}

/** Renderiza uma página do documento já aberto em imagem (para OCR). */
export async function renderPdfPageToDataUrl(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  scale = 2
): Promise<string> {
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

/** Quantidade de páginas de um documento já aberto (não relê o arquivo). */
export function countPdfPages(pdf: PDFDocumentProxy): number {
  return pdf.numPages;
}
