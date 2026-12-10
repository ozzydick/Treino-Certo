/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Leitura de arquivo UMA ÚNICA VEZ, em memória.
 *
 * Bug corrigido (10/12/2026): o arquivo era lido várias vezes e com atraso —
 * o modal esperava o catálogo carregar antes de ler, o PDF escaneado era
 * relido em extractPdfText, countPdfPages e em renderPdfPageToDataUrl por
 * página, e a imagem só era entregue ao tesseract depois de baixar
 * worker/modelo. No Android, a referência ao arquivo (principalmente vindo
 * de Drive/nuvem/WhatsApp) pode expirar nesse intervalo e o navegador lança
 * NotReadableError ("The requested file could not be read...").
 *
 * Regra deste módulo: quem recebe o File/Blob chama `readFileBytes` UMA vez,
 * imediatamente ao selecionar o arquivo, antes de qualquer outro await, e
 * todo o resto do fluxo trabalha só com os bytes em memória (ArrayBuffer).
 * Nenhuma outra função deste fluxo pode reler o File.
 */

export const FILE_READ_ERROR_MESSAGE =
  'Não consegui ler o arquivo — a permissão expirou ou ele foi movido. ' +
  'Salve o arquivo no aparelho (pasta Downloads) e escolha-o novamente; ' +
  'evite escolher direto do Drive/nuvem.';

/** O arquivo foi lido uma única vez, imediatamente ao selecionar. */
export async function readFileBytes(file: File | Blob): Promise<ArrayBuffer> {
  try {
    return await file.arrayBuffer();
  } catch (error) {
    throw new Error(humanizeImportError(error));
  }
}

export function bytesToText(bytes: ArrayBuffer): string {
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

export function bytesToBlob(bytes: ArrayBuffer, type?: string): Blob {
  return new Blob([bytes], type ? { type } : undefined);
}

function isReadError(error: unknown): boolean {
  if (error instanceof Error) {
    if (
      error.name === 'NotReadableError' ||
      error.name === 'NotFoundError' ||
      error.name === 'SecurityError'
    ) {
      return true;
    }
    return /could not be read|not readable|permission|not found|failed to (read|fetch)|file .* (moved|deleted|unavailable)/i.test(
      error.message
    );
  }
  if (typeof error === 'string') {
    return /could not be read|not readable|permission/i.test(error);
  }
  return false;
}

/**
 * Traduz erros de LEITURA do arquivo para português, com orientação do que
 * fazer. Outros erros (ex.: JSON inválido, PDF corrompido) passam intactos,
 * para não esconder a causa real.
 */
export function humanizeImportError(error: unknown): string {
  if (isReadError(error)) return FILE_READ_ERROR_MESSAGE;
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === 'string' && error) return error;
  return 'Não foi possível ler o arquivo. Salve-o no aparelho (pasta Downloads) e tente novamente.';
}
