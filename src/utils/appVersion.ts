/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP17 — Versão real do app, gerada no build.
 *
 * `__APP_VERSION__` é definida em vite.config.ts como
 * `1.1.<AAAAMMDD>-<commit curto>` (ex.: `1.1.20261210-d8be937`).
 * Fora do build (testes com tsx), cai para `1.1-dev`.
 *
 * O selo do cabeçalho exibe a forma curta (`1.1.1210`) e o título
 * completo mostra data + commit, para distinguir qual deploy está rodando.
 */

declare const __APP_VERSION__: string | undefined;

export const APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' && __APP_VERSION__
    ? __APP_VERSION__
    : '1.1-dev';

/** `1.1.20261210-d8be937` → `1.1.1210`; qualquer outro formato → `1.1`. */
export function versionBadgeLabel(version: string): string {
  const match = /^1\.1\.(\d{4})(\d{2})(\d{2})/.exec(version);
  return match ? `1.1.${match[2]}${match[3]}` : '1.1';
}

export const APP_VERSION_BADGE = versionBadgeLabel(APP_VERSION);
