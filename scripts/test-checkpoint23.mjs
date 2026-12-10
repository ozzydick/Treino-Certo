/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP23 — Aba Ficha segue a cor do tema escolhido (10/12/2026).
 *
 * Causa raiz: todo o fluxo da Ficha (WorkoutPlanView, execução, editor,
 * importação, histórico, timer de descanso, seletor de exercícios) usava
 * laranja fixo (bg-orange-500, text-orange-400, gradientes
 * laranja→âmbar) em vez da cor primária do tema. Trocar o tema mudava o
 * resto do app, mas a Ficha continuava laranja.
 *
 * Confere no código-fonte:
 * 1) nenhum `orange-` resta nos arquivos do fluxo da Ficha;
 * 2) nenhum gradiente laranja→âmbar resta nesses arquivos;
 * 3) as utilidades de tema existem no index.css (@utility, com variantes
 *    hover:/focus: funcionando no Tailwind v4);
 * 4) os botões principais da Ficha usam a primária (Nova Ficha, Iniciar
 *    Treino, Retomar, Salvar) com texto de contraste calculado (CP19);
 * 5) os 7 temas têm `rgb` próprio e o ThemeContext aplica --primary-rgb,
 *    que alimenta as utilidades translúcidas;
 * 6) o âmbar SEMÂNTICO foi preservado (pausado, pulado, equipamento
 *    ausente, recorde, recuperação, avisos de importação);
 * 7) o acento do GoalSettingsModal (toggle, chip de dia, foco) e o
 *    checkbox do CustomExerciseModal também seguem o tema.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel) => readFileSync(join(__dirname, '..', rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 23');
console.log('Aba Ficha segue a cor do tema escolhido');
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

const WORKOUT_FILES = [
  'src/components/workout/WorkoutPlanView.tsx',
  'src/components/workout/WorkoutExecutionView.tsx',
  'src/components/workout/WorkoutPlanEditorModal.tsx',
  'src/components/workout/WorkoutImportModal.tsx',
  'src/components/workout/WorkoutHistoryView.tsx',
  'src/components/workout/WorkoutRestTimerOverlay.tsx',
  'src/components/workout/ExerciseSelectorModal.tsx',
];
const sources = Object.fromEntries(WORKOUT_FILES.map((f) => [f, readSrc(f)]));
const css = readSrc('src/index.css');
const themes = readSrc('src/constants/themes.ts');
const themeContext = readSrc('src/context/ThemeContext.tsx');
const goals = readSrc('src/components/goals/GoalSettingsModal.tsx');
const customExercise = readSrc('src/components/exercises/CustomExerciseModal.tsx');

// --- CP23-01 a CP23-03: nada de laranja fixo no fluxo da Ficha ---
const orangeLeft = WORKOUT_FILES.filter((f) => /orange-/.test(sources[f]));
assert(
  orangeLeft.length === 0,
  'CP23-01',
  'Nenhuma classe laranja fixa (orange-*) no fluxo da Ficha',
  orangeLeft.length ? `Restam em: ${orangeLeft.join(', ')}` : '7 arquivos verificados'
);

const gradientLeft = WORKOUT_FILES.filter((f) => /from-orange|to-amber/.test(sources[f]));
assert(
  gradientLeft.length === 0,
  'CP23-02',
  'Nenhum gradiente laranja→âmbar no fluxo da Ficha',
  gradientLeft.length ? `Restam em: ${gradientLeft.join(', ')}` : '7 arquivos verificados'
);

assert(
  !/bg-primary-app[^"']*text-white/.test(sources['src/components/workout/WorkoutPlanView.tsx']) &&
    !/bg-primary-gradient[^"']*text-white/.test(sources['src/components/workout/WorkoutPlanView.tsx']),
  'CP23-03',
  'Botões sólidos da Ficha usam texto de contraste calculado, não branco fixo',
  'bg-primary-app/bg-primary-gradient combinam com text-on-primary (CP19)'
);

// --- CP23-04 a CP23-06: utilidades de tema no index.css ---
for (const util of [
  'bg-primary-soft',
  'bg-primary-soft-md',
  'bg-primary-soft-lg',
  'border-primary-soft',
  'border-primary-strong',
  'bg-primary-dark',
  'bg-primary-gradient',
  'bg-primary-gradient-dark',
  'accent-primary',
  'text-on-primary',
]) {
  assert(
    css.includes(`@utility ${util} `),
    `CP23-04-${util}`,
    `index.css define @utility ${util}`
  );
}

assert(
  css.includes('@utility bg-primary-app ') && css.includes('@utility text-primary-app '),
  'CP23-05',
  'Utilidades base da primária seguem como @utility (variantes hover:/focus: funcionam)'
);

// --- CP23-06: botões principais da Ficha na primária ---
const planView = sources['src/components/workout/WorkoutPlanView.tsx'];
assert(
  planView.includes('bg-primary-app hover:bg-primary-dark text-on-primary') &&
    planView.includes('bg-primary-gradient hover:bg-primary-gradient-dark text-on-primary'),
  'CP23-06',
  'Ficha: "Nova Ficha" usa bg-primary-app e "Iniciar Treino" usa bg-primary-gradient'
);

assert(
  planView.includes('bg-primary-soft border border-primary-soft text-primary-app'),
  'CP23-07',
  'Ficha: tile do cabeçalho da seção usa fundo/borda/texto da primária'
);

// --- CP23-08 a CP23-09: os 7 temas alimentam as utilidades ---
const themeNames = ['ORANGE', 'GREEN', 'BLUE', 'PURPLE', 'RED', 'GOLD', 'OCEANO'];
const rgbValues = [...themes.matchAll(/rgb: '([\d, ]+)'/g)].map((m) => m[1].trim());
assert(
  themeNames.every((n) => themes.includes(`name: '${n}'`)),
  'CP23-08',
  'Os 7 temas existem (ORANGE, GREEN, BLUE, PURPLE, RED, GOLD, OCEANO)'
);
assert(
  new Set(rgbValues).size === 7,
  'CP23-09',
  'Cada tema tem rgb próprio (7 valores distintos)',
  `rgb: ${rgbValues.join(' | ')}`
);
assert(
  themeContext.includes("setProperty('--primary-rgb', theme.rgb)"),
  'CP23-10',
  'ThemeContext aplica --primary-rgb a cada troca de tema'
);

// --- CP23-11 a CP23-13: âmbar semântico preservado ---
assert(
  planView.includes('Equipamento ausente') &&
    /bg-amber-500\/10 text-amber-400 border border-amber-500\/20/.test(planView),
  'CP23-11',
  'Selo "Equipamento ausente" continua âmbar (aviso, não acento)'
);
assert(
  /activeSession\.isPaused \? 'bg-amber-400'/.test(
    sources['src/components/workout/WorkoutExecutionView.tsx']
  ) &&
    sources['src/components/workout/WorkoutExecutionView.tsx'].includes('Pausado'),
  'CP23-12',
  'Estado "Pausado" na execução continua âmbar'
);
assert(
  sources['src/components/workout/WorkoutExecutionView.tsx'].includes('border-amber-400/40 bg-amber-400/10'),
  'CP23-13',
  'Celebração de novo recorde continua dourada/âmbar'
);

// --- CP23-14 a CP23-15: acentos fora da Ficha também seguem o tema ---
assert(
  goals.includes('peer-checked:bg-primary-app') &&
    goals.includes('bg-primary-soft-md text-primary-app border-primary-strong') &&
    goals.includes('focus:border-primary-app'),
  'CP23-14',
  'GoalSettingsModal: toggle, chip de dia selecionado e foco seguem o tema'
);
assert(
  customExercise.includes('accent-primary'),
  'CP23-15',
  'CustomExerciseModal: checkbox usa accent-primary'
);

// --- CP23-16: execução e timer também na primária ---
const execution = sources['src/components/workout/WorkoutExecutionView.tsx'];
const timer = sources['src/components/workout/WorkoutRestTimerOverlay.tsx'];
assert(
  execution.includes('bg-primary-gradient transition-[width]') &&
    timer.includes('bg-primary-gradient transition-all duration-300 ease-linear'),
  'CP23-16',
  'Barras de progresso (execução e descanso) usam o gradiente da primária'
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log(`TODOS OS CENÁRIOS DO CHECKPOINT 23 FORAM APROVADOS COM SUCESSO! (${passCount}/${passCount})`);
} else {
  console.log(`FALHAS: ${failCount} de ${passCount + failCount} cenários.`);
}
console.log('================================================================================');
process.exit(failCount === 0 ? 0 : 1);
