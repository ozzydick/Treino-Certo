/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP24 — Exercícios que faltavam na biblioteca (10/12/2026).
 *
 * O Rodrigo enviou 3 prints da biblioteca de outro app e perguntou se esses
 * exercícios estão na biblioteca do Treino Certo. Conferência no catálogo
 * (309 exercícios, 16 grupos): 13 estavam (alguns com nome um pouco
 * diferente) e 15 faltavam. Ele aprovou incluir os 15, mais 1 adicional
 * (Puxada Articulada unilateral), totalizando 16 exercícios novos.
 *
 * Antes de incluir, foi verificado que nenhum dos 16 existia no catálogo
 * com outro nome equivalente: sem "hulk", sem "hammer", sem "wall ball",
 * sem alongamento/mobilidade como exercício e sem puxada articulada
 * (a mais próxima é a "Remada articulada na máquina", que é remada e não
 * puxada; e a "Puxada alta unilateral na polia", que é no cabo e não na
 * máquina articulada).
 *
 * Novo grupo criado: "alongamento_mobilidade" ("Alongamento e mobilidade"),
 * com 7 exercícios (5 alongamentos + 2 mobilidades). Biblioteca passa de
 * 309 exercícios em 16 grupos para 325 exercícios em 17 grupos.
 *
 * Sem imagem real por enquanto (placeholder nominal, como no CP10): os 16
 * entram no total de arquivos ausentes (critério do CP07), que passa de
 * 142 para 158.
 *
 * Equipamentos aproximados, sem equipamento exato no catálogo de 55 itens:
 * Leg press articulado usa o leg press 45° e Puxada Articulada unilateral
 * usa a remada articulada (máquinas mais próximas). O Wall ball não tem
 * bola medicinal no catálogo de equipamentos e foi registrado como
 * executável sem equipamento catalogado (a descrição deixa claro que a
 * bola medicinal e a parede são necessárias).
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  DEFAULT_EXERCISES_CATALOG,
  filterExercisesCatalog,
  getExerciseCountByMuscleGroup,
  validateExerciseCatalogEntry,
  ORDERED_MUSCLE_GROUPS,
} from '../src/constants/exercisesCatalog.ts';
import { MUSCLE_GROUP_LABELS } from '../src/types/index.ts';
import { DEFAULT_EQUIPMENTS_CATALOG } from '../src/constants/equipmentsCatalog.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const readSrc = (rel) => readFileSync(join(root, rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 24');
console.log('Exercícios que faltavam: 16 incluídos + grupo Alongamento e mobilidade');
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

const BATCH = [
  { name: 'Rosca hulk unilateral na polia', id: 'ex_biceps_rosca_hulk_unilateral_polia', group: 'biceps' },
  { name: 'Rosca hulk unilateral', id: 'ex_biceps_rosca_hulk_unilateral', group: 'biceps' },
  { name: 'Desenvolvimento articulado aberto', id: 'ex_ombros_desenvolvimento_articulado_aberto', group: 'ombros' },
  { name: 'Remada hammer neutra unilateral', id: 'ex_costas_remada_hammer_neutra_unilateral', group: 'costas' },
  { name: 'Elevação frontal unilateral na polia', id: 'ex_ombros_elevacao_frontal_unilateral_polia', group: 'ombros' },
  { name: 'Elevação lateral neutra com halter', id: 'ex_ombros_elevacao_lateral_neutra_halter', group: 'ombros' },
  { name: 'Leg press articulado', id: 'ex_quadriceps_leg_press_articulado', group: 'quadriceps' },
  { name: 'Alongamento quadríceps', id: 'ex_alongamento_quadriceps', group: 'alongamento_mobilidade' },
  { name: 'Alongamento posterior de coxa', id: 'ex_alongamento_posterior_coxa', group: 'alongamento_mobilidade' },
  { name: 'Alongamento peitoral', id: 'ex_alongamento_peitoral', group: 'alongamento_mobilidade' },
  { name: 'Alongamento costas', id: 'ex_alongamento_costas', group: 'alongamento_mobilidade' },
  { name: 'Alongamento glúteo', id: 'ex_alongamento_gluteo', group: 'alongamento_mobilidade' },
  { name: 'Mobilidade de quadril (agachamento profundo)', id: 'ex_mobilidade_quadril_agachamento_profundo', group: 'alongamento_mobilidade' },
  { name: 'Mobilidade torácica deitado', id: 'ex_mobilidade_toracica_deitado', group: 'alongamento_mobilidade' },
  { name: 'Wall ball', id: 'ex_corpo_inteiro_wall_ball', group: 'corpo_inteiro' },
  { name: 'Puxada Articulada unilateral', id: 'ex_costas_puxada_articulada_unilateral', group: 'costas' },
];

const byId = (id) => DEFAULT_EXERCISES_CATALOG.find((ex) => ex.id === id);
const filesInPublic = readdirSync(join(root, 'public/images/exercises'));

// CP24-01: os 16 exercícios existem no catálogo com id e nome exatos.
const missingInCatalog = BATCH.filter(({ id, name }) => {
  const ex = byId(id);
  return !ex || ex.name !== name;
});
assert(
  missingInCatalog.length === 0,
  'CP24-01',
  'Os 16 exercícios existem no catálogo com id e nome exatos',
  missingInCatalog.length === 0
    ? BATCH.map(({ id }) => id).join(', ')
    : `Faltando: ${missingInCatalog.map(({ id }) => id).join(', ')}`
);

// CP24-02: catálogo com 325 exercícios e nenhum id duplicado.
const ids = DEFAULT_EXERCISES_CATALOG.map((ex) => ex.id);
assert(
  DEFAULT_EXERCISES_CATALOG.length === 325 && new Set(ids).size === ids.length,
  'CP24-02',
  'Biblioteca com 325 exercícios (309 + 16) e nenhum id duplicado',
  `Total: ${DEFAULT_EXERCISES_CATALOG.length} | Únicos: ${new Set(ids).size}`
);

// CP24-03: grupo novo "alongamento_mobilidade" registrado e com 7 exercícios.
const countsByGroup = getExerciseCountByMuscleGroup(DEFAULT_EXERCISES_CATALOG);
assert(
  ORDERED_MUSCLE_GROUPS.length === 17 &&
    ORDERED_MUSCLE_GROUPS.includes('alongamento_mobilidade') &&
    MUSCLE_GROUP_LABELS.alongamento_mobilidade === 'Alongamento e mobilidade' &&
    countsByGroup.alongamento_mobilidade === 7,
  'CP24-03',
  'Grupo novo "Alongamento e mobilidade" registrado com 7 exercícios',
  `Grupos: ${ORDERED_MUSCLE_GROUPS.length} | Alongamento e mobilidade: ${countsByGroup.alongamento_mobilidade}`
);

// CP24-04: os 16 passam na validação oficial do catálogo.
const invalid = BATCH.filter(({ id }) => !validateExerciseCatalogEntry(byId(id)).valid);
assert(
  invalid.length === 0,
  'CP24-04',
  'Os 16 passam na validação oficial do catálogo (ids, grupos e equipamentos)',
  invalid.length === 0
    ? 'Todos válidos'
    : `Inválidos: ${invalid.map(({ id }) => id).join(', ')}`
);

// CP24-05: os 16 têm demonstração completa no padrão do sistema.
const incomplete = BATCH.filter(({ id }) => {
  const ex = byId(id);
  return (
    !ex ||
    ex.shortDescription.trim().length < 20 ||
    ex.initialPosition.trim().length < 20 ||
    ex.executionSteps.length < 3 ||
    (ex.breathingGuide || '').trim().length < 15 ||
    ex.commonMistakes.length < 2 ||
    ex.safetyTips.length < 2
  );
});
assert(
  incomplete.length === 0,
  'CP24-05',
  'Os 16 têm demonstração completa (descrição, posição inicial, passos, respiração, erros e segurança)',
  incomplete.length === 0 ? 'Todos completos' : `Incompletos: ${incomplete.map(({ id }) => id).join(', ')}`
);

// CP24-06: os 16 estão no grupo certo e sem imagem real (placeholder nominal).
const wrongGroup = BATCH.filter(({ id, group }) => byId(id)?.primaryMuscleGroup !== group);
const withImage = BATCH.filter(({ id }) => filesInPublic.includes(`${id}.webp`));
const notUnverified = BATCH.filter(({ id }) => byId(id)?.externalVideoVerified !== false);
const missingFiles = DEFAULT_EXERCISES_CATALOG.filter(
  (ex) => !filesInPublic.includes(`${ex.id}.webp`)
);
assert(
  wrongGroup.length === 0 &&
    withImage.length === 0 &&
    notUnverified.length === 0 &&
    missingFiles.length === 158,
  'CP24-06',
  'Grupos certos, sem imagem real e sem vídeo validado (ausentes: 142 → 158)',
  `Grupo errado: ${wrongGroup.length} | Com imagem: ${withImage.length} | Ausentes no catálogo: ${missingFiles.length}`
);

// CP24-07: distribuição por grupo confere com o esperado.
assert(
  countsByGroup.biceps === 24 &&
    countsByGroup.ombros === 27 &&
    countsByGroup.costas === 31 &&
    countsByGroup.quadriceps === 29 &&
    countsByGroup.corpo_inteiro === 17,
  'CP24-07',
  'Distribuição por grupo confere (Bíceps 24, Ombros 27, Costas 31, Quadríceps 29, Corpo inteiro 17)',
  `Bíceps: ${countsByGroup.biceps} | Ombros: ${countsByGroup.ombros} | Costas: ${countsByGroup.costas} | Quadríceps: ${countsByGroup.quadriceps} | Corpo inteiro: ${countsByGroup.corpo_inteiro}`
);

// CP24-08: referências de equipamento dos 16 existem no catálogo de 55 itens.
const validEquipmentIds = new Set(DEFAULT_EQUIPMENTS_CATALOG.map((eq) => eq.id));
const badRefs = BATCH.filter(({ id }) => {
  const ex = byId(id);
  return ex.compatibleEquipmentIds.some((eqId) => !validEquipmentIds.has(eqId));
});
assert(
  badRefs.length === 0,
  'CP24-08',
  'Nenhuma referência a equipamento inexistente nos 16 exercícios',
  badRefs.length === 0 ? 'Todas as referências existem' : `Com erro: ${badRefs.map(({ id }) => id).join(', ')}`
);

// CP24-09: Puxada Articulada unilateral não duplica os exercícios próximos.
const puxadaArt = byId('ex_costas_puxada_articulada_unilateral');
const remadaArt = byId('ex_costas_remada_articulada_maquina');
const puxadaUnilateralPolia = byId('ex_costas_puxada_alta_unilateral_polia');
assert(
  !!puxadaArt &&
    puxadaArt.name === 'Puxada Articulada unilateral' &&
    puxadaArt.primaryMuscleGroup === 'costas' &&
    (!remadaArt || remadaArt.id !== puxadaArt.id) &&
    (!puxadaUnilateralPolia || puxadaUnilateralPolia.id !== puxadaArt.id),
  'CP24-09',
  'Puxada Articulada unilateral é entrada própria, sem duplicar Remada articulada nem Puxada unilateral na polia',
  `id: ${puxadaArt?.id} | equipamento: ${puxadaArt?.compatibleEquipmentIds.join(', ')}`
);

// CP24-10: o filtro da biblioteca retorna os 7 do grupo novo.
const filteredNewGroup = filterExercisesCatalog(DEFAULT_EXERCISES_CATALOG, {
  muscleGroup: 'alongamento_mobilidade',
});
assert(
  filteredNewGroup.length === 7 &&
    filteredNewGroup.every((ex) => ex.primaryMuscleGroup === 'alongamento_mobilidade'),
  'CP24-10',
  'Filtro da biblioteca retorna os 7 exercícios de Alongamento e mobilidade',
  filteredNewGroup.map((ex) => ex.name).join(' | ')
);

// CP24-11: o banner da Academia mostra o novo total de 325 exercícios.
const gymView = readSrc('src/components/equipments/GymEquipmentsView.tsx');
assert(
  gymView.includes('325 exercícios'),
  'CP24-11',
  'Banner da Academia mostra 325 exercícios',
  gymView.includes('325 exercícios') ? '325 exercícios no banner' : 'Banner desatualizado'
);

// CP24-12: nenhum dos 16 é duplicata de exercício existente com outro nome.
const duplicateNames = BATCH.filter(({ id, name }) => {
  const normalized = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return DEFAULT_EXERCISES_CATALOG.some(
    (ex) =>
      ex.id !== id &&
      ex.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === normalized
  );
});
assert(
  duplicateNames.length === 0,
  'CP24-12',
  'Nenhum dos 16 duplica o nome de outro exercício do catálogo',
  duplicateNames.length === 0 ? 'Sem nomes duplicados' : `Duplicados: ${duplicateNames.map(({ id }) => id).join(', ')}`
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log('TODOS OS CENÁRIOS DO CHECKPOINT 24 FORAM APROVADOS COM SUCESSO!');
} else {
  console.log(`FALHAS: ${failCount} cenário(s) com problema. Verifique os itens acima.`);
  process.exit(1);
}
console.log('================================================================================');
