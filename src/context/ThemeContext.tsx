/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_THEME_ID, THEMES } from '../constants/themes';
import { dbService, safeLocalStorageGet } from '../services/db';
import { ColorScheme, ThemeConfig, ThemeId } from '../types';
import { getOnPrimaryTextColor } from '../utils/themeContrast';

interface ThemeContextType {
  currentThemeId: ThemeId;
  themeConfig: ThemeConfig;
  setTheme: (themeId: ThemeId) => Promise<void>;
  reloadPreferences: () => Promise<void>;
  availableThemes: ThemeConfig[];
  // CP21 — modo claro/escuro, independente da cor do tema.
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyThemeTokens(theme: ThemeConfig, scheme: ColorScheme) {
  const root = document.documentElement;
  root.style.setProperty('--primary', theme.primaryHex);
  // CP19 — cor do texto sobre a cor primária, calculada pela luminância
  // (preto ou branco, a que tiver maior contraste). Usada pela classe
  // `.text-on-primary` em selos e botões com fundo da cor primária.
  // Não depende do modo claro/escuro: o fundo primário é o mesmo nos dois.
  root.style.setProperty('--on-primary', getOnPrimaryTextColor(theme.primaryHex));
  root.style.setProperty('--primary-light', theme.complementaryHex);
  root.style.setProperty('--primary-dark', theme.primaryDarkHex);
  root.style.setProperty('--primary-rgb', theme.rgb);
  root.style.setProperty('--primary-glow', `rgba(${theme.rgb}, 0.28)`);
  root.style.setProperty('--primary-border', `rgba(${theme.rgb}, 0.4)`);
  root.style.setProperty('--primary-surface', `rgba(${theme.rgb}, 0.12)`);

  // CP21 — o modo claro/escuro vive no atributo `data-theme-mode` do
  // <html>; é ele que liga a camada clara do index.css.
  root.dataset.themeMode = scheme;
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', scheme === 'light' ? '#F1F5F5' : '#061A1C');
  }
}

// Preferência do sistema, usada SÓ como padrão inicial quando não há
// escolha salva — nunca sobrescreve o que o usuário já escolheu.
function systemColorScheme(): ColorScheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function readSavedColorScheme(): ColorScheme | null {
  const cached =
    safeLocalStorageGet('treino_certo_preferences') ||
    safeLocalStorageGet('fit_app_preferences');
  if (!cached) return null;
  try {
    const parsed = JSON.parse(cached);
    if (parsed.colorScheme === 'light' || parsed.colorScheme === 'dark') {
      return parsed.colorScheme as ColorScheme;
    }
  } catch {
    // ignore
  }
  return null;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>(() => {
    const cached =
      safeLocalStorageGet('treino_certo_preferences') ||
      safeLocalStorageGet('fit_app_preferences');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed.theme && THEMES[parsed.theme as ThemeId]) {
          return parsed.theme as ThemeId;
        }
      } catch {
        // ignore
      }
    }
    return DEFAULT_THEME_ID;
  });
  // CP21 — escolha salva vence; sem ela, vale a preferência do sistema.
  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(
    () => readSavedColorScheme() ?? systemColorScheme(),
  );

  useEffect(() => {
    const config = THEMES[currentThemeId] || THEMES[DEFAULT_THEME_ID];
    applyThemeTokens(config, colorScheme);
  }, [currentThemeId, colorScheme]);

  const loadPreferencesFromStorage = async () => {
    try {
      const prefs = await dbService.getPreferences();
      if (prefs.theme && THEMES[prefs.theme]) {
        setCurrentThemeId(prefs.theme);
        applyThemeTokens(THEMES[prefs.theme], colorScheme);
      }
      if (prefs.colorScheme === 'light' || prefs.colorScheme === 'dark') {
        setColorSchemeState(prefs.colorScheme);
        const config = THEMES[prefs.theme] || THEMES[currentThemeId] || THEMES[DEFAULT_THEME_ID];
        applyThemeTokens(config, prefs.colorScheme);
      }
    } catch (e) {
      console.warn('Falha ao carregar preferências de tema:', e);
    }
  };

  useEffect(() => {
    loadPreferencesFromStorage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = async (themeId: ThemeId) => {
    if (!THEMES[themeId]) return;
    const config = THEMES[themeId];
    applyThemeTokens(config, colorScheme);
    setCurrentThemeId(themeId);
    await dbService.savePreferences({ theme: themeId });
  };

  const setColorScheme = async (scheme: ColorScheme) => {
    if (scheme !== 'light' && scheme !== 'dark') return;
    const config = THEMES[currentThemeId] || THEMES[DEFAULT_THEME_ID];
    applyThemeTokens(config, scheme);
    setColorSchemeState(scheme);
    await dbService.savePreferences({ colorScheme: scheme });
  };

  const reloadPreferences = async () => {
    await loadPreferencesFromStorage();
  };

  const themeConfig = THEMES[currentThemeId] || THEMES[DEFAULT_THEME_ID];

  return (
    <ThemeContext.Provider
      value={{
        currentThemeId,
        themeConfig,
        setTheme,
        reloadPreferences,
        availableThemes: Object.values(THEMES),
        colorScheme,
        setColorScheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
