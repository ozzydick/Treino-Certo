/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Palette, RefreshCw } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { NavigationTab } from '../../types';
import { APP_VERSION, APP_VERSION_BADGE } from '../../utils/appVersion';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  currentTab: NavigationTab;
  onNavigate: (tab: NavigationTab) => void;
  onOpenThemeSelector: () => void;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenThemeSelector, onRefresh }) => {
  const { themeConfig } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full bg-app-header/90 backdrop-blur-xl border-b border-white/5 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* Brand identity */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="Ir para o início do TREINO CERTO"
          className="flex items-center gap-2.5 cursor-pointer select-none group text-left rounded-xl focus-visible:outline-offset-4"
        >
          {/* CP21 — logotipo do app (braço com raio), no lugar do monograma
              "TC" em texto. O ícone já tem fundo branco no próprio desenho,
              então o tile usa fundo branco para ele não ficar estranho sobre
              o fundo escuro do cabeçalho — igual ao ícone instalado no celular. */}
          <div className="relative w-9 h-9 rounded-xl bg-white border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-primary-app transition shadow-sm shrink-0">
            <img
              src="/pwa-192x192.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold tracking-wider text-white">TREINO CERTO</span>
              {/* CP17 — selo com a versão real do build (data + commit),
                  não mais um valor fixo. O título mostra a versão completa. */}
              <span
                className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider text-on-primary"
                style={{ backgroundColor: themeConfig.primaryHex }}
                title={`Versão ${APP_VERSION}`}
              >
                v{APP_VERSION_BADGE}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Seu treino. Sua evolução.</p>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="flex items-center gap-1.5 px-2.5 py-2 min-h-10 rounded-lg bg-surface-elevated border border-white/10 hover:border-primary-app text-xs text-slate-200 transition active:scale-95"
            title="Atualizar aplicativo sem perder a tela atual"
            aria-label="Atualizar aplicativo"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[11px] font-semibold text-slate-300 hidden sm:inline">Atualizar</span>
          </button>

          {/* PWA Install mini trigger */}
          <PWAInstallButton variant="header" />

          {/* Quick theme trigger button */}
          <button
            onClick={onOpenThemeSelector}
            className="flex items-center gap-1.5 px-2.5 py-2 min-h-10 rounded-lg bg-surface-elevated border border-white/10 hover:border-primary-app text-xs text-slate-200 transition active:scale-95"
            title={`Tema atual: ${themeConfig.name}`}
          >
            <div
              className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-xs"
              style={{ backgroundColor: themeConfig.primaryHex }}
            />
            <span className="text-[11px] font-semibold text-slate-300 hidden sm:inline">
              {themeConfig.name}
            </span>
            <Palette className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>
    </header>
  );
};
