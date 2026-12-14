import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

// CP17 — versão real gerada no build (data + commit curto), exibida no
// selo do cabeçalho para distinguir qual deploy está rodando.
function buildAppVersion(): string {
  const now = new Date();
  const yyyymmdd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  let commit = 'local';
  try {
    commit =
      execSync('git rev-parse --short HEAD', {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim() || 'local';
  } catch {
    // Sem git no ambiente de build: a data já distingue o deploy.
  }
  return `1.1.${yyyymmdd}-${commit}`;
}

export default defineConfig(() => {
  return {
    // CP17 — versão real do build, usada em src/utils/appVersion.ts.
    define: {
      __APP_VERSION__: JSON.stringify(buildAppVersion()),
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        // CP17 — 'prompt' em vez de 'autoUpdate': a versão nova só é
        // aplicada quando o usuário toca em "Atualizar" no banner de
        // nova versão (AppUpdateBanner) ou no botão Atualizar do
        // cabeçalho. Antes, o service worker trocava a versão em
        // silêncio e a primeira carga após cada deploy servia o app
        // antigo sem nenhum aviso.
        registerType: 'prompt',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'icon.svg'],
        manifest: {
          id: '/',
          name: 'TREINO CERTO — Seu treino. Sua evolução.',
          short_name: 'TREINO CERTO',
          description: 'Aplicativo Premium de acompanhamento pessoal de musculação e cardio.',
          theme_color: '#061A1C',
          background_color: '#061A1C',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          // CP12: inclui .mjs para precachear o worker do pdfjs-dist — sem
          // isso a importação de PDF não funcionaria offline após a instalação.
          // CP26: mp4 entra no precache — animações 3D dos 15 exercícios do plano (~2 MB) offline.
          globPatterns: ['**/*.{js,mjs,css,html,ico,png,svg,webp,woff,woff2,mp4}'],
          globIgnores: ['**/assets/aistudio/**'],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
