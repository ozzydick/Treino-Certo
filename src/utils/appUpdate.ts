/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP17 — Atualização do PWA com aviso ao usuário.
 *
 * Com `registerType: 'prompt'` (vite.config.ts), o service worker novo
 * fica aguardando até o usuário aceitar. Este módulo registra o worker
 * uma única vez, guarda o `updateSW` e expõe se há atualização pendente.
 *
 * - `AppUpdateBanner` chama `initAppUpdate` e mostra o banner quando
 *   `onNeedRefresh` dispara.
 * - O botão "Atualizar" do cabeçalho (App.handleRefresh) chama
 *   `applyPendingAppUpdate` antes de recarregar: se há versão nova
 *   aguardando, ela é ativada e a página recarrega já na versão nova;
 *   se não há, o comportamento antigo (recarregar mantendo a tela) é
 *   preservado.
 */

import { registerSW } from 'virtual:pwa-register';

type UpdateSW = (reloadPage?: boolean) => Promise<void>;

let updateSW: UpdateSW | null = null;
let pendingUpdate = false;
let initialized = false;

export function initAppUpdate(onNeedRefresh: () => void): void {
  if (initialized) return;
  initialized = true;
  updateSW = registerSW({
    onNeedRefresh() {
      pendingUpdate = true;
      onNeedRefresh();
    },
    onRegisteredSW(_swUrl, registration) {
      // Checa por atualização logo no registro, sem esperar o ciclo do navegador.
      if (registration) void registration.update().catch(() => {});
    },
  });
}

export function hasPendingAppUpdate(): boolean {
  return pendingUpdate;
}

/** Ativa a versão nova aguardando e recarrega. Retorna false se não havia nada pendente. */
export async function applyPendingAppUpdate(): Promise<boolean> {
  if (!updateSW || !pendingUpdate) return false;
  await updateSW(true);
  return true;
}
