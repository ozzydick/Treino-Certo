/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP19 — Contraste do texto sobre a cor primária do tema.
 *
 * Antes, todo texto sobre fundo da cor primária usava `text-black` (ou
 * `text-white`) fixo, o que deixava o contraste fraco em alguns temas
 * (ex.: preto sobre BLUE #3B82F6, branco sobre GOLD #D6A348).
 *
 * A cor do texto agora é calculada pela luminância relativa (WCAG 2.1):
 * entre preto e branco, vence a que tiver maior razão de contraste com o
 * fundo. O objetivo é >= 4.5:1 (AA para texto normal) em todos os temas.
 */

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const value = parseInt(full, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function linearize(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** Luminância relativa WCAG 2.1 de uma cor hexadecimal (0 a 1). */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/** Razão de contraste WCAG 2.1 entre duas cores hexadecimais (1 a 21). */
export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const [lighter, darker] = lumA >= lumB ? [lumA, lumB] : [lumB, lumA];
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Cor de texto (preto ou branco) com o melhor contraste sobre o fundo
 * informado. Devolve '#FFFFFF' ou '#000000'.
 */
export function getOnPrimaryTextColor(backgroundHex: string): '#FFFFFF' | '#000000' {
  const blackContrast = contrastRatio(backgroundHex, '#000000');
  const whiteContrast = contrastRatio(backgroundHex, '#FFFFFF');
  return whiteContrast > blackContrast ? '#FFFFFF' : '#000000';
}

/** Razão de contraste mínima AA para texto normal (WCAG 2.1). */
export const MIN_TEXT_CONTRAST_AA = 4.5;
