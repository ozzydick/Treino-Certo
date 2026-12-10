/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP17 — Lote prioritário da auditoria (10/12/2026).
 *
 * Valida a lógica pura de src/utils/appVersion.ts (selo de versão gerado
 * no build) e confere no código-fonte os 6 itens do lote:
 * 1) atualização do PWA com banner e versão real no selo;
 * 2) rótulos internos de desenvolvimento fora da interface;
 * 3) modais sem ficar escondidos atrás do cabeçalho/barra inferior;
 * 4) fileiras de filtros com indicação de rolagem e nomes distintos;
 * 5) tela inicial sem duplicação (Treino de hoje único + recuperação sem selo repetido);
 * 6) detalhe do exercício sem prometer vídeo/3D que não existe e selo
 *    "Equipamento ausente" no lugar do enganoso "Sem equipamento".
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { APP_VERSION, APP_VERSION_BADGE, versionBadgeLabel } from '../src/utils/appVersion.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel) => readFileSync(join(__dirname, '..', rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 17');
console.log('Lote prioritário da auditoria: atualização, rótulos, modais, filtros,');
console.log('tela inicial e detalhe do exercício');
console.log('================================================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition, testCode, testTitle, details = '') {
  if (condition) {
    passCount++;
    console.log(`[PASS] ${testCode}. ${testTitle}`);
    if (details) console.log(`       ↳ ${details}`);
  } else {
    failCount++;
    console.log(`[FAIL] ${testCode}. ${testTitle}`);
    if (details) console.log(`       ↳ ${details}`);
  }
}

// --- Item 1: versão real ----------------------------------------------------
assert(
  versionBadgeLabel('1.1.20261210-d8be937') === '1.1.1210',
  'CP17-01',
  'Selo de versão: data do build vira forma curta (1.1.20261210 → 1.1.1210)',
  'Distingue qual deploy está rodando'
);
assert(
  versionBadgeLabel('1.1-dev') === '1.1' && versionBadgeLabel('') === '1.1',
  'CP17-02',
  'Selo de versão: formato desconhecido cai para 1.1, sem quebrar',
  'Fallback seguro fora do build'
);
assert(
  typeof APP_VERSION === 'string' && APP_VERSION.length > 0 && APP_VERSION_BADGE === versionBadgeLabel(APP_VERSION),
  'CP17-03',
  'APP_VERSION e APP_VERSION_BADGE exportados e consistentes',
  `APP_VERSION=${APP_VERSION}`
);
{
  const viteConfig = readSrc('vite.config.ts');
  assert(
    viteConfig.includes("registerType: 'prompt'") &&
      !viteConfig.includes("registerType: 'autoUpdate'") &&
      viteConfig.includes('__APP_VERSION__') &&
      viteConfig.includes('git rev-parse --short HEAD'),
    'CP17-04',
    'vite.config: registerType prompt (não autoUpdate) + versão data/commit no build',
    'A versão nova só é aplicada com ação do usuário'
  );
}
{
  const banner = readSrc('src/components/common/AppUpdateBanner.tsx');
  const appUpdate = readSrc('src/utils/appUpdate.ts');
  const app = readSrc('src/App.tsx');
  assert(
    banner.includes('Nova versão disponível') &&
      banner.includes('Atualizar agora') &&
      appUpdate.includes("from 'virtual:pwa-register'") &&
      appUpdate.includes('onNeedRefresh') &&
      appUpdate.includes('applyPendingAppUpdate') &&
      app.includes('<AppUpdateBanner />') &&
      app.includes('applyPendingAppUpdate()'),
    'CP17-05',
    'Banner de nova versão existe, registra o SW e o botão Atualizar do cabeçalho aplica a versão pendente',
    'virtual:pwa-register + applyPendingAppUpdate no handleRefresh'
  );
}
{
  // Ignora comentários: o CP17 menciona "v1.1" no comentário explicativo.
  const header = readSrc('src/components/common/Header.tsx')
    .split('\n')
    .filter((line) => !line.trim().startsWith('//') && !line.trim().startsWith('*') && !line.trim().startsWith('{/*'))
    .join('\n');
  assert(
    header.includes('APP_VERSION_BADGE') &&
      header.includes('APP_VERSION') &&
      !header.includes('v1.1'),
    'CP17-06',
    'Cabeçalho: selo usa a versão real do build, sem "v1.1" fixo',
    'title com a versão completa (data + commit)'
  );
}

// --- Item 2: rótulos internos fora da interface ------------------------------
{
  const gym = readSrc('src/components/equipments/GymEquipmentsView.tsx');
  const evo = readSrc('src/components/evolution/EvolutionView.tsx');
  const profile = readSrc('src/components/profile/ProfileView.tsx');
  const history = readSrc('src/components/workout/WorkoutHistoryView.tsx');
  const visible = (src) =>
    src
      .split('\n')
      .filter((line) => !line.trim().startsWith('//') && !line.trim().startsWith('*') && !line.trim().startsWith('{/*'))
      .join('\n');
  assert(
    !visible(gym).includes('Checkpoint 02') &&
      !visible(evo).includes('CHECKPOINT 05') &&
      !visible(evo).includes('CP09.3') &&
      !visible(profile).includes('CHECKPOINT 01') &&
      !visible(profile).includes('fit_app_db') &&
      !visible(profile).includes('IndexedDB Ativo') &&
      !visible(profile).includes('Backup Atômico') &&
      !visible(profile).includes('5 abas') &&
      !visible(history).includes('CP09.5'),
    'CP17-07',
    'Nenhum rótulo interno visível: sem Checkpoint/CP09.x, fit_app_db, IndexedDB Ativo ou "5 abas"',
    'Comentários de código preservados; só o texto visível foi limpo'
  );
  assert(
    profile.includes('Dados salvos no aparelho') &&
      profile.includes('navegação em 6 abas') &&
      profile.includes('Exportar Backup (JSON)') &&
      profile.includes('Restaurar Backup (JSON)'),
    'CP17-08',
    'Perfil: linguagem de usuário no lugar do jargão, com backup JSON preservado',
    '"Armazenamento & Backup" + rodapé corrigido para 6 abas'
  );
}

// --- Item 3: modais não ficam escondidos ------------------------------------
{
  const css = readSrc('src/index.css');
  assert(
    css.includes('@keyframes app-route-enter') &&
      !/to\s*\{\s*opacity:\s*1;\s*transform:/.test(css) &&
      css.includes('bloco de contenção'),
    'CP17-09',
    'Animação de entrada da rota não retém transform no estado final',
    'Causa raiz: transform retido virava bloco de contenção dos modais fixed'
  );
  const editor = readSrc('src/components/workout/WorkoutPlanEditorModal.tsx');
  const goals = readSrc('src/components/goals/GoalSettingsModal.tsx');
  const selector = readSrc('src/components/workout/ExerciseSelectorModal.tsx');
  assert(
    editor.includes('pb-24 sm:p-4') && goals.includes('pb-24 sm:p-4') && selector.includes('pb-24 sm:p-4'),
    'CP17-10',
    'Modais centralizados reservam espaço da barra inferior no mobile (pb-24)',
    'Título e rodapé (Cancelar/Salvar) ficam visíveis sem rolagem escondida'
  );
}

// --- Item 4: filtros com indicação de rolagem e nomes distintos ------------
{
  const css = readSrc('src/index.css');
  const library = readSrc('src/components/exercises/ExerciseLibraryView.tsx');
  const gym = readSrc('src/components/equipments/GymEquipmentsView.tsx');
  const evo = readSrc('src/components/evolution/EvolutionView.tsx');
  assert(
    css.includes('.scroll-fade-x') &&
      css.includes('mask-image') &&
      library.includes('scroll-fade-x') &&
      gym.includes('scroll-fade-x') &&
      evo.includes('scroll-fade-x'),
    'CP17-11',
    'Fileiras de filtros (Exercícios, Academia, Evolução) têm fade na borda direita',
    'Indica que há mais chips além do cortado'
  );
  assert(
    evo.includes('Calendário & Análises') &&
      !evo.includes('Calendário & Relatórios') &&
      evo.includes('Exportar dados de evolução'),
    'CP17-12',
    'Evolução: sub-aba renomeada para "Calendário & Análises", sem dois "relatórios"',
    'Seção de exportação também renomeada para não confundir'
  );
}

// --- Item 5: tela inicial sem duplicação ------------------------------------
{
  // Ignora comentários: o CP17 menciona "Situação do treino" no comentário explicativo.
  const dashboard = readSrc('src/components/dashboard/DashboardPreview.tsx')
    .split('\n')
    .filter((line) => !line.trim().startsWith('//') && !line.trim().startsWith('*') && !line.trim().startsWith('{/*'))
    .join('\n');
  assert(
    dashboard.includes('Resumo da ficha ativa') &&
      !dashboard.includes('Situação do treino') &&
      !dashboard.includes('Cadastrar Minha Ficha de Treino') &&
      !dashboard.includes('Acessar Ficha e Iniciar Treino'),
    'CP17-13',
    '"Situação do treino" virou resumo compacto; "Treino de hoje" é a única porta de início',
    'Sem CTA duplicado; bloco some quando não há ficha nem sessão'
  );
  const recovery = readSrc('src/components/dashboard/MuscleRecoveryPanel.tsx');
  assert(
    recovery.includes("r.status !== 'never' && r.status !== 'today'"),
    'CP17-14',
    'Recuperação: selo não repete "nunca treinado"/"treinado hoje"',
    'Selo só aparece quando acrescenta informação'
  );
}

// --- Item 6: detalhe do exercício honesto -----------------------------------
{
  const detail = readSrc('src/components/exercises/ExerciseDetailModal.tsx');
  assert(
    !detail.includes('Demonstração 3D realista local') &&
      detail.includes('Ilustração local (disponível offline)'),
    'CP17-15',
    'Detalhe: sem selo "Demonstração 3D realista" para foto estática',
    'Passou a dizer "Ilustração local (disponível offline)"'
  );
  assert(
    detail.includes('este\n              exercício ainda não tem vídeo demonstrativo') &&
      detail.includes('{detail.hasValidExternalVideo && detail.validatedVideoUrl ? ('),
    'CP17-16',
    'Seção de vídeo só aparece com vídeo validado; sem vídeo, aviso claro de que a demonstração é passo a passo + ilustração',
    'Nenhum exercício tem vídeo validado hoje, então a seção fica oculta'
  );
  const selector = readSrc('src/components/workout/ExerciseSelectorModal.tsx');
  assert(
    selector.includes('Equipamento ausente') && !selector.includes('Sem equipamento'),
    'CP17-17',
    'Seletor: selo enganoso "Sem equipamento" virou "Equipamento ausente"',
    'Reflete os equipamentos reais exigidos, sem inventar dados'
  );
}

console.log('\n================================================================================');
console.log(`TOTAL DE CENÁRIOS DO CHECKPOINT 17 EXECUTADOS: ${passCount + failCount}`);
console.log(`APROVADOS: ${passCount} | FALHAS: ${failCount}`);
console.log('================================================================================\n');

if (failCount > 0) {
  console.log('HOUVE FALHAS NO CHECKPOINT 17 — REVISAR ANTES DE PUBLICAR.\n');
  process.exit(1);
}
console.log('TODOS OS CENÁRIOS DO CHECKPOINT 17 FORAM APROVADOS COM SUCESSO!\n');
