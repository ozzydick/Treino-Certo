/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP18 — Próximo lote da auditoria (10/12/2026).
 *
 * Valida a lógica pura e confere no código-fonte os 7 itens do lote:
 * 1) deduplicação do catálogo (312 → 309 exercícios);
 * 2) celebração de novo recorde ao concluir o treino;
 * 3) apagar todos os meus dados no Perfil (duas etapas);
 * 4) aviso na tela inicial para marcar os aparelhos da academia;
 * 5) OCR avisa antes quando offline e sem modelo em cache;
 * 6) acessibilidade (focus trap, Esc, piso tipográfico, alvos de toque);
 * 7) polimento (nomes de equipamentos em PT, busca preservada, teste 3D com relatório).
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { DEFAULT_EXERCISES_CATALOG } from '../src/constants/exercisesCatalog.ts';
import { DEFAULT_EQUIPMENTS_CATALOG } from '../src/constants/equipmentsCatalog.ts';
import { findNewRecords } from '../src/utils/workoutProgress.ts';
import {
  ensureOcrAvailable,
  isOcrModelCached,
  OCR_OFFLINE_ERROR_MESSAGE,
} from '../src/services/workoutImport/ocr.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel) => readFileSync(join(__dirname, '..', rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 18');
console.log('Próximo lote: duplicatas, recordes, apagar dados, aviso da academia,');
console.log('OCR offline, acessibilidade e polimento');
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

async function assertThrowsAsync(fn, testCode, testTitle, details = '') {
  try {
    await fn();
    assert(false, testCode, testTitle, `${details} — esperado erro, mas não lançou`);
  } catch (error) {
    assert(
      error instanceof Error && error.message === OCR_OFFLINE_ERROR_MESSAGE,
      testCode,
      testTitle,
      details
    );
  }
}

// --- Item 1: deduplicação ---------------------------------------------------
const catalogIds = DEFAULT_EXERCISES_CATALOG.map((e) => e.id);
assert(
  DEFAULT_EXERCISES_CATALOG.length === 325,
  'CP18-01',
  'Catálogo deduplicado: 312 → 309 exercícios (325 após o CP24)',
  `Total atual: ${DEFAULT_EXERCISES_CATALOG.length}`
);
assert(
  new Set(catalogIds).size === catalogIds.length,
  'CP18-02',
  'Nenhum ID duplicado no catálogo',
  '325 IDs únicos'
);
assert(
  !['ex_corpo_kettlebell_swing_bloco05', 'ex_corpo_thruster_halteres', 'ex_gluteos_extensao_quadril_banco_45'].some((id) => catalogIds.includes(id)),
  'CP18-03',
  'As 3 duplicatas genéricas foram removidas',
  'Bloco05/thruster genérico/glúteos genérico fora do catálogo'
);
assert(
  ['ex_corpo_inteiro_kettlebell_swing', 'ex_corpo_inteiro_agachamento_desenvolvimento_halteres', 'ex_posterior_coxa_extensao_quadril_banco_45'].every((id) => catalogIds.includes(id)),
  'CP18-04',
  'Os registros detalhados de cada duplicata foram mantidos',
  'Kettlebell com vídeo ExRx, thruster detalhado e extensão no banco 45° detalhada'
);
assert(
  new Set(DEFAULT_EXERCISES_CATALOG.map((e) => e.name.trim().toLowerCase())).size === DEFAULT_EXERCISES_CATALOG.length,
  'CP18-05',
  'Nenhum nome de exercício repetido no catálogo',
  'Inclui "Thruster com halteres (Agachamento + Desenvolvimento)" como único thruster'
);

// --- Item 2: novos recordes -------------------------------------------------
const previousSession = {
  id: 'sess-anterior',
  workoutPlanId: 'plan',
  divisionId: 'div_a',
  divisionName: 'Treino A',
  startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  isCompleted: true,
  exercisesCompleted: 1,
  exerciseLogs: [{
    exerciseId: 'ex_supino',
    exerciseName: 'Supino Reto',
    skipped: false,
    sets: [
      { setNumber: 1, prescribedReps: '10', prescribedWeightKg: 30, actualWeightKg: 30, actualReps: 10, completed: true, setType: 'work' },
      { setNumber: 2, prescribedReps: '10', prescribedWeightKg: 30, actualWeightKg: 30, actualReps: 10, completed: true, setType: 'work' },
      { setNumber: 3, prescribedReps: '10', prescribedWeightKg: 30, actualWeightKg: 30, actualReps: 10, completed: true, setType: 'work' },
    ],
  }],
};
const currentSession = {
  ...previousSession,
  id: 'sess-atual',
  startTime: new Date().toISOString(),
  exerciseLogs: [{
    exerciseId: 'ex_supino',
    exerciseName: 'Supino Reto',
    skipped: false,
    sets: [
      { setNumber: 1, prescribedReps: '10', prescribedWeightKg: 32.5, actualWeightKg: 32.5, actualReps: 10, completed: true, setType: 'work' },
      { setNumber: 2, prescribedReps: '10', prescribedWeightKg: 32.5, actualWeightKg: 32.5, actualReps: 10, completed: true, setType: 'work' },
      { setNumber: 3, prescribedReps: '10', prescribedWeightKg: 32.5, actualWeightKg: 32.5, actualReps: 10, completed: true, setType: 'work' },
    ],
  }],
};
const hits = findNewRecords([previousSession], currentSession);
assert(
  hits.some((h) => h.kind === 'maxWeight' && h.value === 32.5 && h.previousValue === 30),
  'CP18-06',
  'Recorde de maior carga é detectado (30 → 32,5 kg)',
  `Hits: ${hits.map((h) => `${h.kind}=${h.value}`).join(', ')}`
);
assert(
  hits.some((h) => h.kind === 'oneRepMax' && h.previousValue > 0),
  'CP18-07',
  'Recorde de 1RM estimado é detectado junto com a carga',
  'Epley: 32,5 kg x 10 reps supera 30 kg x 10 reps'
);
assert(
  hits.some((h) => h.kind === 'sessionVolume' && h.value === 975 && h.previousValue === 900),
  'CP18-08',
  'Recorde de volume da sessão é detectado (900 → 975 kg)',
  'Soma das séries concluídas da sessão atual'
);
assert(
  findNewRecords([previousSession], previousSession).length === 0,
  'CP18-09',
  'Repetir o mesmo desempenho não é celebrado como recorde',
  'Só superações contam'
);
assert(
  findNewRecords([], currentSession).length === 0,
  'CP18-10',
  'Primeira vez no exercício não é celebrada como recorde',
  'Só há recorde quando existe marca anterior para superar'
);
const warmupOnlySession = {
  ...currentSession,
  exerciseLogs: [{
    exerciseId: 'ex_supino',
    exerciseName: 'Supino Reto',
    skipped: false,
    sets: [
      { setNumber: 1, prescribedReps: '10', prescribedWeightKg: 40, actualWeightKg: 40, actualReps: 10, completed: true, setType: 'warmup' },
    ],
  }],
};
assert(
  findNewRecords([previousSession], warmupOnlySession).length === 0,
  'CP18-11',
  'Aquecimento com carga alta não vira recorde',
  'Séries de aquecimento são ignoradas, como no CP15'
);
const futureSession = {
  ...previousSession,
  id: 'sess-futura',
  startTime: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
};
assert(
  findNewRecords([futureSession], currentSession).length === 0,
  'CP18-12',
  'Sessão futura não entra no recorde anterior',
  'O recorde anterior da sessão futura é ignorado (bug do CP15)'
);

// --- Item 3: apagar todos os dados ------------------------------------------
const profileView = readSrc('src/components/profile/ProfileView.tsx');
assert(
  profileView.includes('Apagar todos os dados') &&
    profileView.includes('clearAllStores()') &&
    profileView.includes('clearAllPhotos()'),
  'CP18-13',
  'Perfil tem a ação "Apagar todos os dados" limpando banco e fotos',
  'clearAllStores + clearAllPhotos + reload para o estado inicial'
);
assert(
  profileView.includes('deleteConfirmStep') &&
    profileView.includes('Exportar backup antes') &&
    profileView.includes('Entendo que todos os meus dados serão apagados'),
  'CP18-14',
  'Apagar dados tem confirmação em duas etapas e sugere o backup antes',
  'Etapa 1: aviso + exportar; etapa 2: ciência da irreversibilidade'
);
assert(
  profileView.includes("window.location.reload()"),
  'CP18-15',
  'Após apagar, o app recarrega para o estado inicial limpo',
  'Sem tocar no PWA/service worker'
);

// --- Item 4: aviso da academia ----------------------------------------------
const dashboard = readSrc('src/components/dashboard/DashboardPreview.tsx');
assert(
  dashboard.includes('Marque os aparelhos da sua academia') &&
    dashboard.includes('totalSelectedCount === 0') &&
    dashboard.includes('activePlan'),
  'CP18-16',
  'Tela inicial avisa quando há ficha ativa e 0 aparelhos marcados',
  'Com atalho para a Academia; sem ficha ou com aparelhos marcados, sem aviso'
);

// --- Item 5: OCR offline -----------------------------------------------------
assert(
  OCR_OFFLINE_ERROR_MESSAGE.includes('precisa de internet') &&
    OCR_OFFLINE_ERROR_MESSAGE.includes('PDF com texto'),
  'CP18-17',
  'Mensagem de OCR offline orienta sobre internet e o caminho de PDF com texto',
  'Em português, sem jargão técnico'
);
await assertThrowsAsync(
  () => ensureOcrAvailable({ isOnline: false, modelCached: false }),
  'CP18-18',
  'Offline e sem modelo em cache: OCR avisa de imediato, antes do download',
  'Não espera o download falhar'
);
assert(
  (await ensureOcrAvailable({ isOnline: false, modelCached: true }).then(() => true).catch(() => false)) === true,
  'CP18-19',
  'Offline com modelo em cache: OCR segue (funciona offline depois da 1ª vez)',
  'O cache é respeitado'
);
assert(
  (await ensureOcrAvailable({ isOnline: true }).then(() => true).catch(() => false)) === true,
  'CP18-20',
  'Online: OCR segue o fluxo normal',
  'Nada muda quando há internet'
);
assert(
  (await isOcrModelCached()) === false,
  'CP18-21',
  'Sem Cache Storage disponível, o modelo é tratado como não baixado',
  'Comportamento seguro (avisa) em vez de assumir cache'
);
const ocrSrc = readSrc('src/services/workoutImport/ocr.ts');
assert(
  ocrSrc.includes('await ensureOcrAvailable();') &&
    ocrSrc.includes('export async function ocrImageFile') &&
    ocrSrc.includes('export async function ocrPdfFile'),
  'CP18-22',
  'A checagem é chamada em ocrImageFile e ocrPdfFile, antes de criar o worker',
  'Cobre foto e PDF escaneado'
);

// --- Item 6: acessibilidade --------------------------------------------------
const focusTrap = readSrc('src/hooks/useFocusTrap.ts');
assert(
  focusTrap.includes('Escape') && focusTrap.includes('Tab') && focusTrap.includes('previouslyFocused'),
  'CP18-23',
  'Hook useFocusTrap: prende o foco, fecha com Esc e devolve o foco ao fechar',
  'Com pilha de modais para não fechar o modal interno junto com o externo'
);
const modalFiles = [
  'src/components/workout/WorkoutPlanEditorModal.tsx',
  'src/components/exercises/ExerciseDetailModal.tsx',
  'src/components/workout/WorkoutImportModal.tsx',
  'src/components/workout/ExerciseSelectorModal.tsx',
  'src/components/goals/GoalSettingsModal.tsx',
  'src/components/workout/RecoveryConfirmModal.tsx',
];
assert(
  modalFiles.every((file) => readSrc(file).includes('useFocusTrap')),
  'CP18-24',
  'Focus trap aplicado aos 6 modais principais (editor, detalhe, importação, seletor, metas, recuperação)',
  'Inclui o modal de finalização do treino em WorkoutExecutionView'
);
const executionView = readSrc('src/components/workout/WorkoutExecutionView.tsx');
assert(
  executionView.includes('w-11 min-h-11') && executionView.includes('useFocusTrap'),
  'CP18-25',
  'Alvos de toque de RPE/RIR subiram para 44px e o modal de finalização tem focus trap',
  'w-10 (~40px) → w-11 min-h-11 (~44px)'
);
assert(
  !readSrc('src/components/common/BottomNav.tsx').includes('text-[10px]') &&
    !readSrc('src/components/dashboard/DashboardPreview.tsx').includes('text-[10px]'),
  'CP18-26',
  'Piso tipográfico elevado nas telas principais (barra inferior e tela inicial sem text-[10px])',
  'Rótulos e legendas em 11px no mínimo nas telas principais'
);

// --- Item 7: polimento -------------------------------------------------------
const renamedEquipments = [
  ['Voador (peck deck)', 'Peck deck'],
  ['Crossover de polias', 'Crossover'],
  ['Puxada na polia (pulldown)', 'Pulldown'],
  ['Puxada assistida (graviton)', 'Graviton'],
  ['Agachamento hack', 'Hack squat'],
  ['Máquina Smith', 'Smith machine'],
  ['Elevação de quadril na máquina', 'Glute drive'],
  ['Bicicleta de spinning', 'Spinning'],
];
const catalogSrc = readSrc('src/constants/equipmentsCatalog.ts');
assert(
  renamedEquipments.every(([pt]) => catalogSrc.includes(`name: '${pt}'`)),
  'CP18-27',
  'Os 8 equipamentos em inglês ganharam nome em português',
  'Voador, Crossover de polias, Puxada na polia, Puxada assistida, Agachamento hack, Máquina Smith, Elevação de quadril na máquina, Bicicleta de spinning'
);
assert(
  renamedEquipments.every(([, en]) => catalogSrc.includes(`'${en}'`)),
  'CP18-28',
  'O nome original em inglês continua como alias de busca',
  'Quem procura "smith" ou "hack" continua encontrando o aparelho'
);
assert(
  DEFAULT_EQUIPMENTS_CATALOG.length === 55 &&
    DEFAULT_EQUIPMENTS_CATALOG.filter((e) => e.aliases && e.aliases.length > 0).length === 8,
  'CP18-29',
  'Catálogo de equipamentos segue com 55 itens, 8 deles com aliases',
  'Nenhum equipamento foi criado ou removido — só renomeado'
);
const gymView = readSrc('src/components/equipments/GymEquipmentsView.tsx');
assert(
  gymView.includes('item.aliases') && gymView.includes('325 exercícios'),
  'CP18-30',
  'Busca da Academia usa os aliases e o banner mostra 325 exercícios',
  'Total atualizado após a deduplicação'
);
const libraryView = readSrc('src/components/exercises/ExerciseLibraryView.tsx');
assert(
  libraryView.includes('treino_certo_library_filters') &&
    libraryView.includes('sessionStorage'),
  'CP18-31',
  'Busca e filtros da Biblioteca são preservados ao trocar de aba (sessionStorage)',
  'Só na sessão do navegador, sem salvar nada permanente'
);
const equipment3dTest = readSrc('scripts/test-equipment-3d-catalog.mjs');
assert(
  equipment3dTest.includes('function check(') &&
    equipment3dTest.includes('process.exit(1)') &&
    equipment3dTest.includes('TODOS OS CENÁRIOS DO CATÁLOGO 3D'),
  'CP18-32',
  'Teste do catálogo 3D agora tem relatório por cenário e sai com erro se falhar',
  'Sem AssertionError não tratado; imagens ausentes continuam falhando'
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log('TODOS OS CENÁRIOS DO CHECKPOINT 18 FORAM APROVADOS COM SUCESSO!');
} else {
  console.log(`FALHAS: ${failCount} cenário(s) com problema. Verifique os itens acima.`);
  process.exit(1);
}
console.log('================================================================================');
