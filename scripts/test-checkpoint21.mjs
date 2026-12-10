/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP21 — Logotipo do app no cabeçalho e correção da instalação do PWA
 * (10/12/2026).
 *
 * Confere no código-fonte:
 * 1) o cabeçalho usa a imagem do novo ícone (braço com raio) no lugar do
 *    monograma "TC" em texto, com fundo branco no tile;
 * 2) nenhum outro "TC" como logotipo resta no app (só menções ao nome
 *    "TREINO CERTO" por extenso, que não são logotipo);
 * 3) o evento `beforeinstallprompt` é capturado em escopo de módulo
 *    (antes do React montar), e não só dentro de `useEffect`;
 * 4) o prompt consumido é descartado nos dois desfechos (aceito ou
 *    dispensado) e a dispensa leva ao guia manual;
 * 5) o cartão de instalação não tem mais o selo morto "Pronto para PWA":
 *    sem prompt automático, oferece o guia de instalação manual;
 * 6) o estado "já instalado" continua claro (standalone) e é atualizado
 *    quando o modo de exibição muda.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel) => readFileSync(join(__dirname, '..', rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 21');
console.log('Logotipo no cabeçalho e instalação do PWA');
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

const header = readSrc('src/components/common/Header.tsx');
const hook = readSrc('src/hooks/usePWAInstall.ts');
const installButton = readSrc('src/components/common/PWAInstallButton.tsx');

// --- CP21-01 a CP21-03: logotipo no cabeçalho ---
assert(
  header.includes('src="/pwa-192x192.png"'),
  'CP21-01',
  'Cabeçalho usa a imagem do ícone do app (pwa-192x192.png)',
  'O tile do logotipo é um <img> do asset já existente em public/.',
);
assert(
  !/>\s*TC\s*</.test(header),
  'CP21-02',
  'Nenhum "TC" em texto resta no cabeçalho',
  'O monograma em texto foi removido junto com o fundo colorido dele.',
);
assert(
  header.includes('bg-white') && header.includes('object-cover'),
  'CP21-03',
  'Tile do logotipo tem fundo branco e a imagem preenche o tile',
  'O ícone já tem fundo branco no desenho; o tile branco evita que ele fique estranho sobre o fundo escuro.',
);

// --- CP21-04: nenhum outro "TC" como logotipo no app ---
const srcFiles = [
  'src/App.tsx',
  'src/components/dashboard/DashboardPreview.tsx',
  'src/components/profile/ProfileView.tsx',
  'src/components/evolution/EvolutionView.tsx',
  'src/components/exercises/ExerciseLibraryView.tsx',
  'src/components/workout/WorkoutPlanView.tsx',
];
const strayTc = srcFiles.filter((f) => />\s*TC\s*</.test(readSrc(f)));
assert(
  strayTc.length === 0,
  'CP21-04',
  'Nenhum outro "TC" como logotipo nas telas principais',
  strayTc.length > 0 ? `Encontrado em: ${strayTc.join(', ')}` : 'Só o nome "TREINO CERTO" por extenso, que não é logotipo.',
);

// --- CP21-05 a CP21-08: captura do beforeinstallprompt ---
assert(
  hook.includes("window.addEventListener('beforeinstallprompt'") &&
    !hook.includes('useEffect(() => {\n    // Detect standalone'),
  'CP21-05',
  'Listener de beforeinstallprompt vive em escopo de módulo',
  'Registrado na importação do módulo, antes do React montar.',
);
assert(
  hook.includes('capturedPrompt') && hook.includes("new CustomEvent('treino-certo:installable')"),
  'CP21-06',
  'Evento capturado fica guardado e avisa o hook quando chega',
  'O hook inicializa o estado com o evento já capturado.',
);
assert(
  hook.includes("window.addEventListener('treino-certo:installable'"),
  'CP21-07',
  'Hook sincroniza o prompt quando o evento chega depois da montagem',
  'Sem isso, um evento capturado após a montagem não apareceria no botão.',
);
assert(
  hook.includes("window.addEventListener('appinstalled'"),
  'CP21-08',
  'Hook escuta appinstalled para marcar o app como instalado',
  'O estado acompanha a instalação feita fora do botão do app.',
);

// --- CP21-09 a CP21-11: prompt consumido e dispensa ---
assert(
  hook.includes('capturedPrompt = null;') && hook.includes('setDeferredPrompt(null);'),
  'CP21-09',
  'Prompt consumido é descartado após a escolha do usuário',
  'Evita chamar prompt() num evento morto num segundo toque.',
);
assert(
  hook.includes('installDismissed') && hook.includes('setInstallDismissed(true)'),
  'CP21-10',
  'Dispensa do prompt é registrada (installDismissed)',
  'O Chrome não volta a disparar o evento por um bom tempo após a dispensa.',
);
assert(
  hook.includes('} catch {') && hook.includes('setInstallDismissed(true)'),
  'CP21-11',
  'Falha ao chamar prompt() cai para o caminho manual, sem erro silencioso',
  'O catch descarta o evento e marca a dispensa.',
);

// --- CP21-12 a CP21-14: cartão de instalação sem beco sem saída ---
assert(
  !installButton.includes('Pronto para PWA'),
  'CP21-12',
  'Selo morto "Pronto para PWA" removido do cartão',
  'Era um texto sem botão e sem ação — o que parecia quebrado.',
);
assert(
  installButton.includes('Ver como instalar') && installButton.includes('showAndroidGuide'),
  'CP21-13',
  'Sem prompt automático, o cartão oferece o guia de instalação manual',
  'Botão "Ver como instalar" abre o guia do menu do navegador.',
);
assert(
  installButton.includes('Instalar manualmente') && installButton.includes('installDismissed'),
  'CP21-14',
  'Após dispensar o prompt, o botão vira "Instalar manualmente"',
  'Deixa claro que o caminho agora é o manual.',
);

// --- CP21-15 a CP21-17: guia manual e estado instalado ---
assert(
  installButton.includes('Instalar app') && installButton.includes('Adicionar à tela inicial'),
  'CP21-15',
  'Guia manual explica o menu do Chrome no Android',
  'Passos: menu ⋮ → "Instalar app" / "Adicionar à tela inicial" → confirmar.',
);
assert(
  installButton.includes('Salvar e compartilhar') && installButton.includes('Instalar TREINO CERTO'),
  'CP21-16',
  'Guia manual cobre também o computador (Chrome/Edge)',
  'E explica que a opção pode não aparecer se o app já estiver instalado.',
);
assert(
  hook.includes("matchMedia('(display-mode: standalone)')") &&
    hook.includes("addEventListener('change', handleDisplayModeChange)"),
  'CP21-17',
  'Detecção de "já instalado" acompanha mudança do modo de exibição',
  'Antes o standalone só era lido uma vez, na montagem do hook.',
);
assert(
  installButton.includes('Aplicativo instalado (PWA Standalone)'),
  'CP21-18',
  'Cartão diz claramente quando o app já está instalado',
  'Sem parecer quebrado: selo verde com o estado instalado.',
);

// --- CP21-19 a CP21-30: modo claro (terceiro item do CP21) ---
const themeContext = readSrc('src/context/ThemeContext.tsx');
const css = readSrc('src/index.css');
const themeModal = readSrc('src/components/theme/ThemeLibraryModal.tsx');
const chart = readSrc('src/components/evolution/SvgLineChart.tsx');
const indexHtml = readSrc('index.html');
const types = readSrc('src/types/index.ts');

assert(
  types.includes("colorScheme?: ColorScheme") && types.includes("export type ColorScheme = 'dark' | 'light'"),
  'CP21-19',
  'Preferências ganham colorScheme (dark | light), separado da cor do tema',
  'Persistido junto com as demais preferências, sem tocar nos dados de treino.',
);
assert(
  themeContext.includes('colorScheme') &&
    themeContext.includes('setColorScheme') &&
    themeContext.includes('data-theme-mode') &&
    themeContext.includes('dataset.themeMode'),
  'CP21-20',
  'ThemeContext expõe colorScheme/setColorScheme e aplica data-theme-mode no <html>',
  'É o atributo que liga a camada clara do CSS.',
);
assert(
  themeContext.includes('prefers-color-scheme: light') &&
    themeContext.includes('readSavedColorScheme'),
  'CP21-21',
  'Sem escolha salva, o padrão inicial é a preferência do sistema',
  'A escolha salva, quando existe, vence — nunca é sobrescrita.',
);
assert(
  themeContext.includes("savePreferences({ colorScheme: scheme })"),
  'CP21-22',
  'Escolha claro/escuro é persistida nos dados locais',
  'Sobrevive a recarregamentos e reinstalações do PWA.',
);
assert(
  css.includes('html[data-theme-mode="light"]') && css.includes('--app-bg: #F1F5F5'),
  'CP21-23',
  'Camada clara redefine as superfícies (fundo, cartões, cabeçalho, inputs)',
  'As classes semânticas (.bg-surface-card etc.) passam a usar os valores claros.',
);
assert(
  css.includes('html[data-theme-mode="light"] .text-white') &&
    css.includes('html[data-theme-mode="light"] .text-slate-400'),
  'CP21-24',
  'Camada clara remapeia texto branco/cinza para tons escuros legíveis',
  'Cobre texto principal, secundário, hover e placeholders.',
);
assert(
  css.includes('.bg-orange-500.text-white') && css.includes('.bg-red-600.text-white'),
  'CP21-25',
  'Texto branco é MANTIDO sobre botões sólidos coloridos',
  'Laranja/vermelho/verde sólidos continuam com texto branco nos dois modos.',
);
assert(
  !css.includes('html[data-theme-mode="light"] .text-on-primary'),
  'CP21-26',
  'Contraste dos selos (CP19, --on-primary) não é tocado pelo modo claro',
  'O fundo primário é o mesmo nos dois modos; o cálculo por luminância vale para ambos.',
);
assert(
  css.includes('--chart-grid') && chart.includes('var(--chart-grid)') && chart.includes('var(--chart-label)'),
  'CP21-27',
  'Gráfico de evolução usa variáveis de grade/rótulo que trocam com o modo',
  'Grades e rótulos brancos sumiriam no fundo claro.',
);
assert(
  themeModal.includes('Aparência') &&
    themeModal.includes('Escuro') &&
    themeModal.includes('Claro') &&
    themeModal.includes('setColorScheme'),
  'CP21-28',
  'Controle claro/escuro fica junto ao seletor de temas (biblioteca de temas)',
  'Segmentado Escuro | Claro, no topo do modal, valendo para os 7 temas.',
);
assert(
  indexHtml.includes('dataset.themeMode') && indexHtml.includes('prefers-color-scheme: light'),
  'CP21-29',
  'index.html aplica o modo salvo antes do React montar',
  'Evita a primeira pintura no modo errado (piscada escuro → claro).',
);
assert(
  themeModal.includes('src="/pwa-192x192.png"') && !themeModal.includes('>\n                    F\n                  <'),
  'CP21-30',
  'Prévia do modal de temas usa o ícone do app, não mais o "F"',
  'A miniatura do cabeçalho na prévia acompanha o logotipo novo.',
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log(`TODOS OS CENÁRIOS DO CHECKPOINT 21 FORAM APROVADOS COM SUCESSO! (${passCount}/${passCount})`);
} else {
  console.log(`FALHAS NO CHECKPOINT 21: ${failCount} de ${passCount + failCount} cenários.`);
  process.exitCode = 1;
}
console.log('================================================================================\n');
