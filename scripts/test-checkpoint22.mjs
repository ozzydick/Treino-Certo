/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP22 — Lote de ilustrações 3D da ficha (10/12/2026).
 *
 * As 8 imagens do lote foram geradas com nomes inventados (ex_peito_pec_deck,
 * ex_peito_supino_reto_articulado, ex_triceps_pulley_barra_v,
 * ex_quadriceps_leg_press, ex_adutores_cadeira_adutora,
 * ex_costas_remada_sentada_polia_baixa, ex_quadriceps_agachamento_sumo,
 * ex_panturrilhas_panturrilha_sentado) que NÃO existem no catálogo. O
 * mapeamento oficial ficha → catálogo está em
 * src/services/workoutImport/matcher.ts (aliases). Os nomes canônicos
 * finais (ids reais do catálogo) são:
 *
 *   Ficha                              → id canônico (arquivo final)
 *   Pec Deck / Voador                  → ex_peito_crucifixo_peck_deck
 *   Supino Reto Articulado Máquina     → ex_peito_supino_maquina
 *   Tríceps Pulley Barra V             → ex_triceps_pulley_barra
 *   Leg Press                          → ex_quadriceps_leg_press_45
 *   Cadeira Adutora                    → ex_adutores_abdutores_aducao_cadeira_adutora
 *   Remada Sentada Polia Baixa         → ex_costas_remada_baixa_triangulo
 *   Agachamento Sumô                   → ex_quadriceps_agachamento_sumo_halter
 *   Panturrilha Sentado                → ex_panturrilhas_sentado_maquina
 *
 * 7 dos 8 exercícios já tinham ilustração real no catálogo; as imagens
 * novas substituem as anteriores nesses ids (as antigas seguem
 * preservadas no histórico do git). Só a Cadeira Adutora era lacuna real:
 * sem arquivo e sem entrada no mapa. Por isso o total de arquivos
 * ausentes (critério do CP07) cai de 143 para 142, e não para 135.
 *
 * DEFEITOS REPORTADOS POR RODRIGO (10/12/2026, após ver as 8 imagens):
 * o aparelho some nas sequências (nas fases do movimento). Marcadas para
 * regeneração posterior, sobre os nomes canônicos acima (sem gerar novas
 * imagens neste CP):
 *   - ex_peito_crucifixo_peck_deck (Pec Deck: máquina some nas fases finais)
 *   - ex_triceps_pulley_barra (Tríceps Pulley: polia mal aparece nas fases 2 e 3)
 *   - ex_quadriceps_leg_press_45 (Leg Press: plataforma deslocada na 3ª fase)
 *   - ex_costas_remada_baixa_triangulo (Remada Sentada: máquina e triângulo
 *     inconsistentes entre as fases)
 * As outras 4 (Supino Reto, Cadeira Adutora, Agachamento Sumô, Panturrilha
 * Sentado) não foram sinalizadas com defeito.
 */

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { DEFAULT_EXERCISES_CATALOG } from '../src/constants/exercisesCatalog.ts';
import { REALISTIC_3D_EXERCISE_IMAGES } from '../src/components/exercises/ExerciseIllustration.tsx';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const readSrc = (rel) => readFileSync(join(root, rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 22');
console.log('Lote de ilustrações 3D da ficha: 8 exercícios ligados pelos ids canônicos');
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

/** Dimensões de um WebP (lossy VP8 ou lossless VP8L) a partir do cabeçalho. */
function webpDimensions(filePath) {
  const buf = readFileSync(filePath);
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    return null;
  }
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    // Largura/altura de 14 bits em little-endian nos bytes 26-29.
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

const BATCH = [
  { ficha: 'Pec Deck / Voador', id: 'ex_peito_crucifixo_peck_deck', regenerar: true },
  { ficha: 'Supino Reto Articulado Máquina', id: 'ex_peito_supino_maquina', regenerar: false },
  { ficha: 'Tríceps Pulley Barra V', id: 'ex_triceps_pulley_barra', regenerar: true },
  { ficha: 'Leg Press', id: 'ex_quadriceps_leg_press_45', regenerar: true },
  { ficha: 'Cadeira Adutora', id: 'ex_adutores_abdutores_aducao_cadeira_adutora', regenerar: false },
  { ficha: 'Remada Sentada Polia Baixa', id: 'ex_costas_remada_baixa_triangulo', regenerar: true },
  { ficha: 'Agachamento Sumô', id: 'ex_quadriceps_agachamento_sumo_halter', regenerar: false },
  { ficha: 'Panturrilha Sentado', id: 'ex_panturrilhas_sentado_maquina', regenerar: false },
];

const filesInPublic = readdirSync(join(root, 'public/images/exercises'));

// CP22-01: as 8 entradas no mapa apontam para os caminhos canônicos.
assert(
  BATCH.every(({ id }) => REALISTIC_3D_EXERCISE_IMAGES[id] === `/images/exercises/${id}.webp`),
  'CP22-01',
  'Mapa REALISTIC_3D_EXERCISE_IMAGES liga os 8 exercícios aos caminhos canônicos',
  BATCH.map(({ id }) => `${id}: ${REALISTIC_3D_EXERCISE_IMAGES[id] || '(ausente)'}`).join(' | ')
);

// CP22-02: os 8 arquivos físicos existem em disco com os nomes canônicos.
const missingOnDisk = BATCH.filter(({ id }) => !existsSync(join(root, 'public/images/exercises', `${id}.webp`)));
assert(
  missingOnDisk.length === 0,
  'CP22-02',
  'Os 8 arquivos físicos existem com os nomes canônicos',
  missingOnDisk.length === 0 ? BATCH.map(({ id }) => `${id}.webp`).join(', ') : `Faltando: ${missingOnDisk.map(({ id }) => id).join(', ')}`
);

// CP22-03: as 8 imagens estão no padrão do catálogo (1200x600 WebP, padrão CP25 otimizado p/ precache).
const badDims = BATCH.filter(({ id }) => {
  const dims = webpDimensions(join(root, 'public/images/exercises', `${id}.webp`));
  return !dims || dims.width !== 1200 || dims.height !== 600;
});
assert(
  badDims.length === 0,
  'CP22-03',
  'As 8 imagens estão no padrão do catálogo (1200x600 WebP)',
  badDims.length === 0 ? 'Todas 1200x600 WebP' : `Fora do padrão: ${badDims.map(({ id }) => id).join(', ')}`
);

// CP22-04: os 8 exercícios existem no catálogo oficial.
const missingInCatalog = BATCH.filter(({ id }) => !DEFAULT_EXERCISES_CATALOG.some((ex) => ex.id === id));
assert(
  missingInCatalog.length === 0,
  'CP22-04',
  'Os 8 exercícios existem no catálogo oficial (325 exercícios)',
  `Catálogo: ${DEFAULT_EXERCISES_CATALOG.length} exercícios`
);

// CP22-05: o matcher oficial casa cada nome da ficha com o id canônico.
const matcherSrc = readSrc('src/services/workoutImport/matcher.ts');
const MATCHER_ALIASES = [
  ['pec deck', 'ex_peito_crucifixo_peck_deck'],
  ['supino reto articulado maquina', 'ex_peito_supino_maquina'],
  ['triceps pulley barra v', 'ex_triceps_pulley_barra'],
  ['leg press', 'ex_quadriceps_leg_press_45'],
  ['cadeira adutora', 'ex_adutores_abdutores_aducao_cadeira_adutora'],
  ['remada sentada polia baixa triangulo', 'ex_costas_remada_baixa_triangulo'],
  ['agachamento sumo', 'ex_quadriceps_agachamento_sumo_halter'],
  ['panturrilha sentado', 'ex_panturrilhas_sentado_maquina'],
];
const missingAliases = MATCHER_ALIASES.filter(
  ([alias, id]) => !matcherSrc.includes(`'${alias}': '${id}'`)
);
assert(
  missingAliases.length === 0,
  'CP22-05',
  'O matcher oficial casa os 8 nomes da ficha com os ids canônicos',
  missingAliases.length === 0
    ? 'Aliases verificados em src/services/workoutImport/matcher.ts'
    : `Faltando: ${missingAliases.map(([a, i]) => `${a} → ${i}`).join(', ')}`
);

// CP22-06: ExerciseIllustration resolve a imagem pelo mapa (detalhe, biblioteca e execução).
const illustrationSrc = readSrc('src/components/exercises/ExerciseIllustration.tsx');
assert(
  illustrationSrc.includes('REALISTIC_3D_EXERCISE_IMAGES[exerciseId]'),
  'CP22-06',
  'ExerciseIllustration exibe a imagem real via REALISTIC_3D_EXERCISE_IMAGES[exerciseId]',
  'Sem a entrada no mapa, o exercício cai no placeholder nominal'
);

// CP22-07: ExerciseDetailModal usa o mesmo mapa (selo "Ilustração local").
const detailSrc = readSrc('src/components/exercises/ExerciseDetailModal.tsx');
assert(
  detailSrc.includes('REALISTIC_3D_EXERCISE_IMAGES[exercise.id]'),
  'CP22-07',
  'ExerciseDetailModal consulta REALISTIC_3D_EXERCISE_IMAGES para o detalhe do exercício',
  'O selo de ilustração local depende dessa consulta'
);

// CP22-08: exercícios sem imagem caíram de 143 para 142 (critério do CP07).
// Só a Cadeira Adutora era lacuna real; os outros 7 substituíram imagens
// já existentes nos mesmos ids, sem mudar a contagem.
const missingFiles = DEFAULT_EXERCISES_CATALOG.filter(
  (ex) => !filesInPublic.includes(`${ex.id}.webp`)
);
assert(
  missingFiles.length === 158,
  'CP22-08',
  'Exercícios sem imagem real: 158 arquivos ausentes (eram 143 antes do CP22; 158 após o CP24)',
  `Catálogo: ${DEFAULT_EXERCISES_CATALOG.length} | Arquivos WebP no diretório: ${filesInPublic.filter((f) => f.endsWith('.webp')).length} | Ausentes: ${missingFiles.length}`
);

// CP22-09: nenhuma referência quebrada no mapa (todos os caminhos existem em disco).
let brokenPathCount = 0;
for (const [exerciseId, imagePath] of Object.entries(REALISTIC_3D_EXERCISE_IMAGES)) {
  const fileName = imagePath.replace('/images/exercises/', '');
  if (!existsSync(join(root, 'public/images/exercises', fileName))) {
    brokenPathCount++;
    console.log(`       ↳ [ERRO] Imagem não encontrada para ${exerciseId}: ${fileName}`);
  }
}
assert(
  brokenPathCount === 0,
  'CP22-09',
  'Nenhuma referência quebrada no mapa de imagens 3D',
  `Caminhos auditados: ${Object.keys(REALISTIC_3D_EXERCISE_IMAGES).length} | Links quebrados: ${brokenPathCount}`
);

// CP22-10: nenhum dos 8 arquivos com id inventado permanece no diretório.
const INVENTED_IDS = [
  'ex_peito_pec_deck',
  'ex_peito_supino_reto_articulado',
  'ex_triceps_pulley_barra_v',
  'ex_quadriceps_leg_press',
  'ex_adutores_cadeira_adutora',
  'ex_costas_remada_sentada_polia_baixa',
  'ex_quadriceps_agachamento_sumo',
  'ex_panturrilhas_panturrilha_sentado',
];
const orphanFiles = filesInPublic.filter((f) => INVENTED_IDS.includes(f.replace(/\.webp$/, '')));
assert(
  orphanFiles.length === 0,
  'CP22-10',
  'Nenhum arquivo .webp com id inventado do lote permanece no diretório',
  orphanFiles.length === 0
    ? 'Os 8 ids inventados foram renomeados para os canônicos'
    : `Órfãos: ${orphanFiles.join(', ')}`
);

// CP22-11: nenhum original media-generation*.webp restante no diretório.
const leftoverOriginals = filesInPublic.filter(
  (f) => f.startsWith('media-generation-') && f.endsWith('.webp')
);
assert(
  leftoverOriginals.length === 0,
  'CP22-11',
  'Nenhum arquivo original media-generation*.webp restante no diretório',
  leftoverOriginals.length === 0
    ? 'Somente os arquivos canônicos permanecem'
    : `Restantes: ${leftoverOriginals.join(', ')}`
);

// CP22-12: as 4 imagens com defeito reportado por Rodrigo estão marcadas
// para regeneração (documentação no próprio teste; regeneração fora do CP22).
const flagged = BATCH.filter((b) => b.regenerar).map((b) => b.id);
assert(
  flagged.length === 4 &&
    flagged.includes('ex_peito_crucifixo_peck_deck') &&
    flagged.includes('ex_triceps_pulley_barra') &&
    flagged.includes('ex_quadriceps_leg_press_45') &&
    flagged.includes('ex_costas_remada_baixa_triangulo'),
  'CP22-12',
  '4 imagens marcadas para regeneração: Pec Deck, Tríceps Pulley, Leg Press e Remada Sentada',
  `Marcadas: ${flagged.join(', ')} — defeito: aparelho some/inconsistente nas fases do movimento`
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log('TODOS OS CENÁRIOS DO CHECKPOINT 22 FORAM APROVADOS COM SUCESSO!');
} else {
  console.log(`FALHAS: ${failCount} cenário(s) com problema. Verifique os itens acima.`);
  process.exit(1);
}
console.log('================================================================================');
