/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP26 — Animações 3D dos 15 exercícios do plano + ilustrações corrigidas.
 * Loops locais em public/videos/exercises/, precacheados pelo PWA (offline),
 * ilustração como capa/poster e fallback, toggle Ilustração/Animação,
 * prefers-reduced-motion sem autoplay. Puxada corrigida: supinada, barra reta.
 */

import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  EXERCISE_ANIMATION_VIDEOS,
  REALISTIC_3D_EXERCISE_IMAGES,
} from '../src/components/exercises/ExerciseIllustration.tsx';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const readSrc = (rel) => readFileSync(join(root, rel), 'utf8');

let pass = 0;
let fail = 0;
const check = (cond, label, detail = '') => {
  if (cond) { pass++; console.log(`  ✓ ${label}`); }
  else { fail++; console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`); }
};

console.log('CP26 — animações 3D do plano + ilustrações corrigidas\n');

const entries = Object.entries(EXERCISE_ANIMATION_VIDEOS);
check(entries.length === 15, '15 animações mapeadas', `${entries.length}`);

let totalBytes = 0;
for (const [id, path] of entries) {
  check(path === `/videos/exercises/${id}.mp4`, `caminho canônico ${id}`, path);
  const file = join(root, 'public', path);
  check(existsSync(file) && statSync(file).size > 50000, `arquivo existe ${id}`,
    existsSync(file) ? `${statSync(file).size} bytes` : 'ausente');
  if (existsSync(file)) totalBytes += statSync(file).size;
  check(Boolean(REALISTIC_3D_EXERCISE_IMAGES[id]), `ilustração capa/fallback ${id}`);
}
check(totalBytes > 0 && totalBytes < 3_000_000, 'total dos vídeos < 3 MB', `${totalBytes} bytes`);

const onDisk = readdirSync(join(root, 'public/videos/exercises')).filter((f) => f.endsWith('.mp4'));
check(onDisk.length === 15, '15 mp4 em public/videos/exercises, nenhum extra/reprovado', onDisk.join(','));

// Ilustrações corrigidas 1200x600 (dimensões WebP VP8 no cabeçalho).
function webpSize(file) {
  const buf = readFileSync(file);
  // VP8 lossy: largura/altura nos bytes 26-29 (14 bits cada).
  return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
}
for (const stem of ['ex_costas_puxada_alta_pegada_fechada', 'ex_abdomen_abdominal_maquina']) {
  const file = join(root, `public/images/exercises/${stem}.webp`);
  const { width, height } = webpSize(file);
  check(width === 1200 && height === 600, `ilustração corrigida 1200x600 ${stem}`, `${width}x${height}`);
}

const ill = readSrc('src/components/exercises/ExerciseIllustration.tsx');
check(ill.includes('prefers-reduced-motion'), 'respeita prefers-reduced-motion');
check(ill.includes('playsInline') && ill.includes('muted') && ill.includes('loop'), 'vídeo mudo em loop playsInline');
check(ill.includes('poster={realisticImageSrc}'), 'ilustração como poster/capa');
check(ill.includes('onError') && ill.includes('setVideoFailed'), 'fallback ilustração se vídeo falhar');
check(ill.includes('IntersectionObserver'), 'autoplay só quando visível');
check(ill.includes('Ilustração') && ill.includes('Animação'), 'toggle Ilustração/Animação');

check(readSrc('src/components/exercises/ExerciseDetailModal.tsx').includes('animated'),
  'detalhe do exercício usa animação');
check(readSrc('src/components/workout/WorkoutExecutionView.tsx').includes('animated'),
  'execução usa animação');
check(readSrc('vite.config.ts').includes('mp4'), 'PWA precache inclui mp4 (offline)');

const fichas = readSrc('src/constants/exercisesInstructorFichas.ts');
check(fichas.includes('supinada') && fichas.includes('barra reta'),
  'descrição da puxada coerente: supinada, barra reta');
check(fichas.includes("id: 'ex_costas_puxada_alta_pegada_fechada'"), 'id da puxada inalterado');

console.log(`\nCP26: ${pass} passaram, ${fail} falharam`);
process.exit(fail ? 1 : 0);
