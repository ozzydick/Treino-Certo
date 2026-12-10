/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP15 — Recordes pessoais e progressão de carga.
 *
 * Valida a lógica pura de src/utils/workoutProgress.ts (recordes) e
 * src/utils/loadProgression.ts (último desempenho + sugestão de carga):
 * maior carga, maior volume numa sessão, 1RM estimado (Epley), sugestão de
 * progressão quando completou tudo vs. quando não completou, exercício sem
 * histórico (sem recorde) e série não concluída/pulada que não conta.
 */

import { buildExerciseProgress, buildPersonalRecords, estimateOneRepMax } from '../src/utils/workoutProgress.ts';
import {
  getLastExercisePerformance,
  parseTargetReps,
  suggestNextLoad,
} from '../src/utils/loadProgression.ts';

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 15');
console.log('Recordes pessoais e progressão de carga');
console.log('================================================================================\n');

let passed = 0;
let failed = 0;
const check = (name, condition, detail = '') => {
  if (condition) {
    passed++;
    console.log(`  ✓ ${name}`);
  } else {
    failed++;
    console.log(`  ✗ ${name}${detail ? ` — ${detail}` : ''}`);
  }
};

const set = (n, weight, reps, completed = true, type = 'working') => ({
  setNumber: n,
  setType: type,
  prescribedReps: '10-12',
  prescribedWeightKg: weight,
  actualReps: reps,
  actualWeightKg: weight,
  completed,
});

const session = (id, start, logs, completed = true) => ({
  id,
  workoutPlanId: 'plan_1',
  planName: 'Ficha',
  divisionId: 'div_a',
  divisionName: 'Treino A',
  startTime: start,
  endTime: start,
  isCompleted: completed,
  exercisesCompleted: logs.length,
  exerciseLogs: logs,
});

const SUPINO = 'ex_peito_supino_reto_barra';
const LEG = 'ex_quadriceps_leg_press_45';

const s1 = session('s1', '2026-12-01T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [
    set(1, 20, 10, true, 'warmup'),
    set(2, 60, 10), set(3, 60, 10), set(4, 60, 9),
  ]},
]);
const s2 = session('s2', '2026-12-04T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [
    set(1, 62.5, 12), set(2, 62.5, 12), set(3, 62.5, 12),
  ]},
  { exerciseId: LEG, exerciseName: 'Leg Press', order: 2, sets: [
    set(1, 120, 12), set(2, 120, 12), set(3, 120, 10),
  ]},
]);
const s3 = session('s3', '2026-12-08T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [
    set(1, 62.5, 12), set(2, 62.5, 11), set(3, 62.5, 8, false),
  ]},
]);
const skipped = session('s4', '2026-12-09T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, skipped: true, sets: [set(1, 100, 5)] },
]);
const incomplete = session('s5', '2026-12-09T11:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [set(1, 90, 5)] },
], false);
const future = session('s6', '2999-01-01T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [set(1, 200, 1)] },
]);

// --- 1RM (Epley) ---
check('1RM Epley: 100 kg x 5 = 116,7 kg', Math.abs(estimateOneRepMax(100, 5) - 116.666) < 0.01, `obtido: ${estimateOneRepMax(100, 5)}`);
check('1RM não estima acima de 12 reps', estimateOneRepMax(40, 15) === 0);
check('1RM com carga 0 é 0', estimateOneRepMax(0, 10) === 0);

// --- Recordes ---
const records = buildPersonalRecords([s1, s2, s3, skipped, incomplete, future]);
const supino = records.find((r) => r.exerciseId === SUPINO);
check('Supino tem recorde', !!supino);
check('Maior carga do supino é 62,5 kg (100 kg pulado e 200 kg futuro não contam)', supino?.maxWeightKg === 62.5, `obtido: ${supino?.maxWeightKg}`);
check('1RM estimado do supino é 87,5 kg (62,5 x 12)', Math.abs((supino?.estimatedOneRepMaxKg || 0) - 87.5) < 0.01, `obtido: ${supino?.estimatedOneRepMaxKg}`);
check('Maior volume do supino numa sessão é 2.250 kg (62,5 x 12 x 3)', supino?.maxSessionVolumeKg === 2250, `obtido: ${supino?.maxSessionVolumeKg}`);
check('Melhor série do supino é 62,5 kg x 12', supino?.bestSet.weightKg === 62.5 && supino?.bestSet.reps === 12);
check('Aquecimento não entra no volume da sessão (s1: 60x10+60x10+60x9 = 1.740)', (() => {
  const points = buildExerciseProgress([s1]).get(SUPINO) || [];
  return points[0]?.sessionVolumeKg === 1740;
})());
check('Exercício sem histórico não tem recorde', !records.find((r) => r.exerciseId === 'ex_inexistente'));
check('Leg Press tem recorde com maior carga 120 kg', records.find((r) => r.exerciseId === LEG)?.maxWeightKg === 120);

// --- Último desempenho ---
const last = getLastExercisePerformance([s1, s2, s3, skipped, incomplete, future], SUPINO);
check('Último desempenho é a sessão s3 (pulada/incompleta/futura ignoradas)', last?.sessionId === 's3', `obtido: ${last?.sessionId}`);
check('Último desempenho: 2 séries concluídas de 3', last?.completedSets === 2 && last?.totalSets === 3);
check('Sem histórico retorna null', getLastExercisePerformance([s1], 'ex_inexistente') === null);
check('parseTargetReps: "10-12" → 10 e "12" → 12', parseTargetReps('10-12') === 10 && parseTargetReps('12') === 12);

// --- Sugestão de progressão ---
const completedAll = getLastExercisePerformance([s1, s2], SUPINO);
const sugUp = suggestNextLoad({ last: completedAll, prescribedSets: 3, prescribedReps: '10-12' });
check('Completou 3x12 a 62,5 kg → sugerir 67,5 kg (+5, carga >= 40)', sugUp.kind === 'increase' && sugUp.suggestedWeightKg === 67.5, `obtido: ${sugUp.kind} ${sugUp.suggestedWeightKg}`);

const small = session('s7', '2026-12-04T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [set(1, 35, 12), set(2, 35, 12), set(3, 35, 12)] },
]);
const sugSmall = suggestNextLoad({ last: getLastExercisePerformance([small], SUPINO), prescribedSets: 3, prescribedReps: '10-12' });
check('Completou 3x12 a 35 kg → sugerir 37,5 kg (+2,5, carga < 40)', sugSmall.kind === 'increase' && sugSmall.suggestedWeightKg === 37.5, `obtido: ${sugSmall.kind} ${sugSmall.suggestedWeightKg}`);

const shortReps = session('s8', '2026-12-04T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [set(1, 35, 12), set(2, 35, 10), set(3, 35, 9)] },
]);
const sugKeep = suggestNextLoad({ last: getLastExercisePerformance([shortReps], SUPINO), prescribedSets: 3, prescribedReps: '10-12' });
check('Completou as séries mas faltaram reps → manter 35 kg', sugKeep.kind === 'keep' && sugKeep.suggestedWeightKg === 35, `obtido: ${sugKeep.kind} ${sugKeep.suggestedWeightKg}`);

const half = session('s9', '2026-12-04T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [set(1, 35, 12), set(2, 35, 12), set(3, 35, 5, false)] },
]);
const sugHalf = suggestNextLoad({ last: getLastExercisePerformance([half], SUPINO), prescribedSets: 3, prescribedReps: '10-12' });
check('Completou 2 de 3 séries → manter 35 kg', sugHalf.kind === 'keep' && sugHalf.suggestedWeightKg === 35, `obtido: ${sugHalf.kind} ${sugHalf.suggestedWeightKg}`);

const few = session('s10', '2026-12-04T10:00:00', [
  { exerciseId: SUPINO, exerciseName: 'Supino Reto', order: 1, sets: [set(1, 35, 8), set(2, 35, 5, false), set(3, 35, 5, false)] },
]);
const sugDown = suggestNextLoad({ last: getLastExercisePerformance([few], SUPINO), prescribedSets: 3, prescribedReps: '10-12' });
check('Completou 1 de 3 séries → reduzir para 32,5 kg', sugDown.kind === 'decrease' && sugDown.suggestedWeightKg === 32.5, `obtido: ${sugDown.kind} ${sugDown.suggestedWeightKg}`);

const bw = session('s11', '2026-12-04T10:00:00', [
  { exerciseId: 'ex_abdomen_supra_solo', exerciseName: 'Abdominal', order: 1, sets: [set(1, 0, 20), set(2, 0, 20), set(3, 0, 20)] },
]);
const sugBw = suggestNextLoad({ last: getLastExercisePerformance([bw], 'ex_abdomen_supra_solo'), prescribedSets: 3, prescribedReps: '20' });
check('Peso corporal: completou 3x20 → sugerir 21 reps', sugBw.kind === 'reps' && sugBw.suggestedReps === 21, `obtido: ${sugBw.kind} ${sugBw.suggestedReps}`);

console.log('\n================================================================================');
console.log(`TOTAL DE CENÁRIOS DO CHECKPOINT 15 EXECUTADOS: ${passed + failed}`);
console.log(`APROVADOS: ${passed} | FALHAS: ${failed}`);
console.log('================================================================================\n');
if (failed > 0) {
  console.log('HOUVE FALHAS NO CHECKPOINT 15. Verifique os cenários acima.\n');
  process.exit(1);
}
console.log('TODOS OS CENÁRIOS DO CHECKPOINT 15 FORAM APROVADOS COM SUCESSO!\n');
