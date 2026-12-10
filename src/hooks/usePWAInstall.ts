/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// CP21 — captura antecipada do `beforeinstallprompt`.
//
// O Chrome dispara esse evento UMA única vez por carregamento de página, e
// pode dispará-lo antes do React montar (o bundle ainda está carregando).
// O hook antigo só registrava o listener dentro de um `useEffect`, depois
// da primeira renderização — se o evento já tivesse passado, ele era
// perdido para sempre e o botão de instalar nunca aparecia ("Pronto para
// PWA" sem nenhuma ação). Por isso o listener vive aqui, em escopo de
// módulo: ele é registrado assim que este módulo é importado (o Header o
// importa, ou seja, no início do boot do app) e o evento fica guardado
// até o hook consumi-lo.
let capturedPrompt: BeforeInstallPromptEvent | null = null;

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    capturedPrompt = e as BeforeInstallPromptEvent;
    window.dispatchEvent(new CustomEvent('treino-certo:installable'));
  });
}

function readStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    () => capturedPrompt,
  );
  const [isInstalled, setIsInstalled] = useState<boolean>(() => readStandalone());
  const [isIOS, setIsIOS] = useState(false);
  // Verdadeiro quando o usuário dispensou o prompt do Chrome. Nesse caso o
  // Chrome não volta a disparar `beforeinstallprompt` por um bom tempo, e
  // chamar `prompt()` de novo num evento já consumido não faz nada — por
  // isso a UI passa a oferecer o caminho manual (menu do navegador).
  const [installDismissed, setInstallDismissed] = useState(false);

  useEffect(() => {
    // iOS não tem `beforeinstallprompt`: a instalação é manual, pelo
    // Compartilhar do Safari.
    const userAgent = typeof window !== 'undefined' ? window.navigator.userAgent.toLowerCase() : '';
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const syncPrompt = () => setDeferredPrompt(capturedPrompt);
    const handleAppInstalled = () => {
      setIsInstalled(true);
      capturedPrompt = null;
      setDeferredPrompt(null);
    };
    // Se o app for instalado (ou aberto já instalado) enquanto a página
    // está aberta, o estado precisa acompanhar — antes só era lido uma vez.
    const media = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = () => setIsInstalled(readStandalone());

    window.addEventListener('treino-certo:installable', syncPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleDisplayModeChange);
    }

    return () => {
      window.removeEventListener('treino-certo:installable', syncPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (typeof media.removeEventListener === 'function') {
        media.removeEventListener('change', handleDisplayModeChange);
      }
    };
  }, []);

  const install = useCallback(async () => {
    if (!deferredPrompt) return false;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      // O evento só pode ser usado uma vez: consumido, ele é descartado
      // nos dois casos — antes, na dispensa, ele ficava guardado e um
      // segundo toque no botão chamava `prompt()` num evento morto.
      capturedPrompt = null;
      setDeferredPrompt(null);
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return true;
      }
      setInstallDismissed(true);
      return false;
    } catch {
      // `prompt()` pode rejeitar se o evento já foi consumido ou se o
      // navegador bloqueou a chamada: descarta e deixa a UI cair para o
      // caminho manual, em vez de falhar em silêncio.
      capturedPrompt = null;
      setDeferredPrompt(null);
      setInstallDismissed(true);
      return false;
    }
  }, [deferredPrompt]);

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    installDismissed,
    install,
  };
}
