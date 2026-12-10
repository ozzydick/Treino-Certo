/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP19 — Correção do tema OCEANO e do contraste dos selos (10/12/2026).
 *
 * Valida a lógica pura de src/utils/themeContrast.ts (luminância e razão
 * de contraste WCAG 2.1) e confere no código-fonte:
 * 1) OCEANO recolorido para azul-petróleo de verdade (nada de verde elétrico);
 * 2) os outros 6 temas intactos;
 * 3) cor do texto sobre a cor primária calculada pela luminância, com
 *    contraste >= 4.5:1 (AA) em todos os 7 temas;
 * 4) selos e botões com fundo primário usando `.text-on-primary`
 *    (tema ativo) ou `getOnPrimaryTextColor()` (tema pré-visualizado).
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { THEMES } from '../src/constants/themes.ts';
import {
  contrastRatio,
  getOnPrimaryTextColor,
  MIN_TEXT_CONTRAST_AA,
  relativeLuminance,
} from '../src/utils/themeContrast.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel) => readFileSync(join(__dirname, '..', rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 19');
console.log('Tema OCEANO azul-petróleo e contraste dos selos pela luminância');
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

function hexToHue(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return 0;
  let hue;
  if (max === r) hue = ((g - b) / delta) % 6;
  else if (max === g) hue = (b - r) / delta + 2;
  else hue = (r - g) / delta + 4;
  hue *= 60;
  return hue < 0 ? hue + 360 : hue;
}

// --- Item 1: OCEANO é azul-petróleo, não verde elétrico ----------------------
const ocean = THEMES.ocean;
assert(
  ocean.primaryHex === '#0E7490',
  'CP19-01',
  'OCEANO: cor primária é azul-petróleo #0E7490',
  `Antes era verde-limão #39F500; agora ${ocean.primaryHex}`
);
assert(
  ocean.label === 'Azul Petróleo' &&
    ocean.description.toLowerCase().includes('petróleo') &&
    !ocean.description.toLowerCase().includes('verde elétrico'),
  'CP19-02',
  'OCEANO: rótulo e descrição falam em azul-petróleo',
  `Rótulo "${ocean.label}" — nada de "Verde Elétrico"`
);
assert(
  hexToHue(ocean.primaryHex) >= 170 && hexToHue(ocean.primaryHex) <= 205,
  'CP19-03',
  'OCEANO: matiz da cor primária está na faixa azul-petróleo (170°–205°)',
  `Matiz medido: ${hexToHue(ocean.primaryHex).toFixed(1)}°`
);
assert(
  ocean.complementaryHex === '#67E8F9' &&
    ocean.primaryDarkHex === '#155E75' &&
    ocean.rgb === '14, 116, 144',
  'CP19-04',
  'OCEANO: variação clara, escura e RGB coerentes com o azul-petróleo',
  'Clara #67E8F9 · escura #155E75 · rgb 14, 116, 144'
);
const themesSrc = readSrc('src/constants/themes.ts');
assert(
  !themesSrc.includes('#39F500') && !themesSrc.includes('Verde Elétrico'),
  'CP19-05',
  'Nenhum vestígio do verde elétrico no catálogo de temas',
  'Nem o hex #39F500 nem o rótulo "Verde Elétrico"'
);

// --- Item 1b: os outros 6 temas não mudaram ----------------------------------
const expectedPrimaries = {
  orange: '#FF7A1A',
  green: '#10B981',
  blue: '#3B82F6',
  purple: '#A855F7',
  red: '#EF4444',
  gold: '#D6A348',
};
assert(
  Object.entries(expectedPrimaries).every(
    ([id, hex]) => THEMES[id].primaryHex === hex
  ),
  'CP19-06',
  'Os outros 6 temas mantêm exatamente as cores primárias originais',
  Object.entries(expectedPrimaries)
    .map(([id, hex]) => `${id} ${hex}`)
    .join(' · ')
);

// --- Item 2: contraste calculado pela luminância -----------------------------
assert(
  Math.abs(relativeLuminance('#000000') - 0) < 1e-9 &&
    Math.abs(relativeLuminance('#FFFFFF') - 1) < 1e-9,
  'CP19-07',
  'Luminância: preto = 0 e branco = 1',
  'Base da escala WCAG'
);
assert(
  Math.abs(contrastRatio('#000000', '#FFFFFF') - 21) < 0.01 &&
    Math.abs(contrastRatio('#FF7A1A', '#FF7A1A') - 1) < 0.01,
  'CP19-08',
  'Razão de contraste: preto/branco = 21 e mesma cor = 1',
  'Extremos da escala WCAG'
);
const expectedOnPrimary = {
  orange: '#000000',
  green: '#000000',
  blue: '#000000',
  purple: '#000000',
  red: '#000000',
  gold: '#000000',
  ocean: '#FFFFFF',
};
assert(
  Object.entries(expectedOnPrimary).every(
    ([id, text]) => getOnPrimaryTextColor(THEMES[id].primaryHex) === text
  ),
  'CP19-09',
  'Texto sobre a cor primária: preto nos 6 temas claros, branco no OCEANO',
  'OCEANO #0E7490 é o único fundo escuro o bastante para texto branco'
);
const contrastDetails = Object.values(THEMES)
  .map((theme) => {
    const text = getOnPrimaryTextColor(theme.primaryHex);
    const ratio = contrastRatio(theme.primaryHex, text);
    return `${theme.name} ${ratio.toFixed(2)}:1 (${text === '#FFFFFF' ? 'branco' : 'preto'})`;
  })
  .join(' · ');
assert(
  Object.values(THEMES).every(
    (theme) =>
      contrastRatio(theme.primaryHex, getOnPrimaryTextColor(theme.primaryHex)) >=
      MIN_TEXT_CONTRAST_AA
  ),
  'CP19-10',
  'Contraste do texto escolhido é >= 4.5:1 (AA) nos 7 temas',
  contrastDetails
);
assert(
  Object.values(THEMES).every((theme) => {
    const chosen = contrastRatio(
      theme.primaryHex,
      getOnPrimaryTextColor(theme.primaryHex)
    );
    const other = contrastRatio(
      theme.primaryHex,
      getOnPrimaryTextColor(theme.primaryHex) === '#FFFFFF' ? '#000000' : '#FFFFFF'
    );
    return chosen >= other;
  }),
  'CP19-11',
  'A cor escolhida é sempre a de maior contraste entre preto e branco',
  'Nunca a pior das duas opções'
);

// --- Item 2b: selos e botões usam a cor calculada ---------------------------
const headerSrc = readSrc('src/components/common/Header.tsx');
assert(
  headerSrc.includes('text-on-primary') && !headerSrc.includes('text-black'),
  'CP19-12',
  'Selo de versão no cabeçalho usa text-on-primary, sem text-black fixo',
  'O selo v1.1.1210 passa a ter contraste adequado em todos os temas'
);
const themeContextSrc = readSrc('src/context/ThemeContext.tsx');
const cssSrc = readSrc('src/index.css');
assert(
  themeContextSrc.includes('--on-primary') &&
    themeContextSrc.includes('getOnPrimaryTextColor(theme.primaryHex)'),
  'CP19-13',
  'ThemeContext define --on-primary a cada troca de tema',
  'Variável recalculada junto com --primary'
);
assert(
  cssSrc.includes('.text-on-primary') &&
    cssSrc.includes('color: var(--on-primary)') &&
    cssSrc.includes('--on-primary: #000000'),
  'CP19-14',
  'CSS define a classe .text-on-primary e o valor padrão da variável',
  'Pré-hidratação coerente com o tema padrão ORANGE (texto preto)'
);
const libraryModalSrc = readSrc('src/components/theme/ThemeLibraryModal.tsx');
assert(
  libraryModalSrc.includes('getOnPrimaryTextColor(previewTheme.primaryHex)') &&
    libraryModalSrc.includes('getOnPrimaryTextColor(theme.primaryHex)') &&
    !libraryModalSrc.includes('text-black'),
  'CP19-15',
  'Modal de temas calcula a cor por tema pré-visualizado, sem text-black',
  'A prévia de cada tema usa a sua própria cor primária, não a do tema ativo'
);
const profileSrc = readSrc('src/components/profile/ProfileView.tsx');
assert(
  (profileSrc.match(/text-black/g) || []).length === 1 &&
    profileSrc.includes('bg-amber-500 text-black'),
  'CP19-16',
  'Único text-black restante no Perfil é o botão âmbar (fundo fixo, não primário)',
  'Âmbar #F59E0B com texto preto tem contraste ~9:1 e não depende do tema'
);
const primaryBgFiles = [
  'src/components/common/InAppReminderBanner.tsx',
  'src/components/common/PWAInstallButton.tsx',
  'src/components/dashboard/DashboardPreview.tsx',
  'src/components/dashboard/TodayWorkoutCard.tsx',
  'src/components/equipments/GymEquipmentsView.tsx',
  'src/components/equipments/EquipmentDetailModal.tsx',
  'src/components/exercises/ExerciseLibraryView.tsx',
  'src/components/exercises/ExerciseDetailModal.tsx',
  'src/components/exercises/CustomExerciseModal.tsx',
  'src/components/goals/GoalSettingsModal.tsx',
  'src/components/evolution/MeasurementModal.tsx',
  'src/components/evolution/EvolutionView.tsx',
  'src/components/workout/RecoveryConfirmModal.tsx',
  'src/components/placeholders/SectionPlaceholder.tsx',
];
assert(
  primaryBgFiles.every((file) => {
    const src = readSrc(file);
    return !src.includes('text-black') && src.includes('text-on-primary');
  }),
  'CP19-17',
  'Todos os componentes com fundo primário usam text-on-primary',
  `${primaryBgFiles.length} arquivos conferidos, sem text-black sobre fundo primário`
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log('TODOS OS CENÁRIOS DO CHECKPOINT 19 FORAM APROVADOS COM SUCESSO!');
} else {
  console.log(`FALHAS: ${failCount} cenário(s) com problema. Verifique os itens acima.`);
  process.exit(1);
}
console.log('================================================================================');
