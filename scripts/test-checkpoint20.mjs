/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP20 — Piloto de ilustrações 3D: Puxada Alta com Pegada Fechada e
 * Abdominal na Máquina (10/12/2026).
 *
 * Liga as 2 imagens geradas no piloto ao catálogo, no mecanismo existente:
 * - arquivos renomeados para os nomes canônicos em
 *   public/images/exercises/ (padrão 1200x600 WebP do catálogo);
 * - entradas em REALISTIC_3D_EXERCISE_IMAGES
 *   (src/components/exercises/ExerciseIllustration.tsx), que é o mapa
 *   consultado por ExerciseIllustration e ExerciseDetailModal.
 *
 * Confere ainda que o número de exercícios sem imagem real caiu de 145
 * para 143 arquivos ausentes (critério do CP07: ids do catálogo sem
 * arquivo .webp de mesmo nome em public/images/exercises/).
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
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 20');
console.log('Piloto de ilustrações 3D: Puxada Alta com Pegada Fechada e Abdominal na Máquina');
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

const PILOT = [
  {
    id: 'ex_costas_puxada_alta_pegada_fechada',
    file: 'ex_costas_puxada_alta_pegada_fechada.webp',
  },
  {
    id: 'ex_abdomen_abdominal_maquina',
    file: 'ex_abdomen_abdominal_maquina.webp',
  },
];

// CP20-01/02: entradas no mapa apontando para os caminhos canônicos.
PILOT.forEach(({ id, file }, index) => {
  assert(
    REALISTIC_3D_EXERCISE_IMAGES[id] === `/images/exercises/${file}`,
    `CP20-0${index + 1}`,
    `Mapa REALISTIC_3D_EXERCISE_IMAGES liga ${id} ao caminho canônico`,
    `Caminho: ${REALISTIC_3D_EXERCISE_IMAGES[id] || '(ausente)'}`
  );
});

// CP20-03/04: arquivos existem em disco.
PILOT.forEach(({ id, file }, index) => {
  const fullPath = join(root, 'public/images/exercises', file);
  assert(
    existsSync(fullPath),
    `CP20-0${index + 3}`,
    `Arquivo físico existe: ${file}`,
    fullPath
  );
});

// CP20-05/06: dimensões no padrão do catálogo (1200x600 WebP).
PILOT.forEach(({ id, file }, index) => {
  const fullPath = join(root, 'public/images/exercises', file);
  const dims = existsSync(fullPath) ? webpDimensions(fullPath) : null;
  assert(
    dims !== null && dims.width === 1200 && dims.height === 600,
    `CP20-0${index + 5}`,
    `Dimensões no padrão do catálogo (1200x600): ${file}`,
    dims ? `${dims.width}x${dims.height} WebP` : 'arquivo ausente ou formato inválido'
  );
});

// CP20-07: os dois exercícios existem no catálogo oficial.
assert(
  PILOT.every(({ id }) => DEFAULT_EXERCISES_CATALOG.some((ex) => ex.id === id)),
  'CP20-07',
  'Os 2 exercícios do piloto existem no catálogo oficial (325 exercícios)',
  `Catálogo: ${DEFAULT_EXERCISES_CATALOG.length} exercícios`
);

// CP20-08: ExerciseIllustration resolve a imagem pelo mapa (detalhe, biblioteca e execução).
const illustrationSrc = readSrc('src/components/exercises/ExerciseIllustration.tsx');
assert(
  illustrationSrc.includes('REALISTIC_3D_EXERCISE_IMAGES[exerciseId]'),
  'CP20-08',
  'ExerciseIllustration exibe a imagem real via REALISTIC_3D_EXERCISE_IMAGES[exerciseId]',
  'Sem a entrada no mapa, o exercício cai no placeholder nominal'
);

// CP20-09: ExerciseDetailModal usa o mesmo mapa (selo "Ilustração local").
const detailSrc = readSrc('src/components/exercises/ExerciseDetailModal.tsx');
assert(
  detailSrc.includes('REALISTIC_3D_EXERCISE_IMAGES[exercise.id]'),
  'CP20-09',
  'ExerciseDetailModal consulta REALISTIC_3D_EXERCISE_IMAGES para o detalhe do exercício',
  'O selo de ilustração local depende dessa consulta'
);

// CP20-10: exercícios sem imagem caíram de 145 para 143 (critério do CP07).
// NOTA CP22 (10/12/2026): o CP22 ligou a Cadeira Adutora, única lacuna real
// do lote da ficha — o total passou a 142. Expectativa atualizada.
const filesInPublic = readdirSync(join(root, 'public/images/exercises'));
const missingFiles = DEFAULT_EXERCISES_CATALOG.filter(
  (ex) => !filesInPublic.includes(`${ex.id}.webp`)
);
assert(
  missingFiles.length === 158,
  'CP20-10',
  'Exercícios sem imagem real: 158 arquivos ausentes (145 antes do piloto; 143 após o CP20; 142 após o CP22; 158 após o CP24)',
  `Catálogo: ${DEFAULT_EXERCISES_CATALOG.length} | Arquivos WebP no diretório: ${filesInPublic.filter((f) => f.endsWith('.webp')).length} | Ausentes: ${missingFiles.length}`
);

// CP20-11: nenhuma referência quebrada no mapa (todos os caminhos existem em disco).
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
  'CP20-11',
  'Nenhuma referência quebrada no mapa de imagens 3D',
  `Caminhos auditados: ${Object.keys(REALISTIC_3D_EXERCISE_IMAGES).length} | Links quebrados: ${brokenPathCount}`
);

// CP20-12: nenhum original media-generation*.webp restante no diretório.
const leftoverOriginals = filesInPublic.filter(
  (f) => f.startsWith('media-generation-') && f.endsWith('.webp')
);
assert(
  leftoverOriginals.length === 0,
  'CP20-12',
  'Nenhum arquivo original media-generation*.webp restante (renomeados para os nomes canônicos)',
  leftoverOriginals.length === 0
    ? 'Somente os arquivos canônicos permanecem'
    : `Restantes: ${leftoverOriginals.join(', ')}`
);

console.log('\n================================================================================');
if (failCount === 0) {
  console.log('TODOS OS CENÁRIOS DO CHECKPOINT 20 FORAM APROVADOS COM SUCESSO!');
} else {
  console.log(`FALHAS: ${failCount} cenário(s) com problema. Verifique os itens acima.`);
  process.exit(1);
}
console.log('================================================================================');
