/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { applyPendingAppUpdate, initAppUpdate } from '../../utils/appUpdate';

/**
 * CP17 — Banner de nova versão do app.
 *
 * Aparece no topo quando o service worker baixa uma versão nova e fica
 * aguardando. Só troca de versão quando o usuário toca em "Atualizar
 * agora" — antes, a versão antiga era servida na primeira carga após
 * cada deploy sem nenhum aviso.
 */
export const AppUpdateBanner: React.FC = () => {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    initAppUpdate(() => setUpdateAvailable(true));
  }, []);

  if (!updateAvailable) return null;

  return (
    <div
      role="status"
      className="sticky top-0 z-[60] w-full bg-amber-500 text-black px-4 py-2.5"
    >
      <div className="max-w-4xl mx-auto flex items-center gap-3">
        <RefreshCw className="w-4 h-4 shrink-0" />
        <p className="text-xs font-bold flex-1 min-w-0">
          Nova versão disponível — atualize para ver as novidades.
        </p>
        <button
          type="button"
          disabled={isUpdating}
          onClick={async () => {
            setIsUpdating(true);
            await applyPendingAppUpdate();
            // Se não havia atualização pendente, recarrega normalmente.
            window.location.reload();
          }}
          className="px-3 py-1.5 rounded-lg bg-black text-white text-xs font-bold shrink-0 disabled:opacity-60"
        >
          {isUpdating ? 'Atualizando…' : 'Atualizar agora'}
        </button>
        <button
          type="button"
          onClick={() => setUpdateAvailable(false)}
          aria-label="Fechar aviso de nova versão"
          className="p-1.5 rounded-lg hover:bg-black/10 shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
