/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP14 — Treino do dia e recuperação muscular.
 *
 * Valida a lógica pura de src/utils/todayWorkout.ts com o catálogo real:
 * rotação A/B/C, dia de descanso (dias preferidos e meta atingida), treino
 * já feito hoje, recuperação em 24h / 48h / 72h, músculo nunca treinado e
 * aviso de divisão com músculo em recuperação. Datas fixas em hora local
 * (10/dez/2026 é quinta-feira; 07/dez é segunda).
 */

import { DEFAULT_EXERCISES_CATALOG } from '../src/constants/exercisesCatalog.ts';
import {
  RECOVERY_THRESHOLD_HOURS,
  calculateMuscleRecovery,
  formatLastTrainedAt,
  getDivisionPrimaryMuscles,
  getRecoveringMusclesForDivision,
  sortMuscleRecoveryByLeastRecovered,
  suggestTodayWorkout,
} from '../src/utils/todayWorkout.ts';

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 14');
console.log('Treino do dia e recuperação muscular');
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
    console.error(`[FAIL] ${testCode}. ${testTitle}`);
    if (details) console.error(`       ↳ ${details}`);
  }
}

const CATALOG = new Map(DEFAULT_EXERCISES_CATALOG.map((e) => [e.id, e]));
const resolve = (id) => CATALOG.get(id);

// Quinta 10/dez/2026 10h (hora local) — base da maioria dos cenários.
const NOW_THU = new Date(2026, 11, 10, 10, 0, 0).getTime();
const NOW_WED = new Date(2026, 11, 9, 10, 0, 0).getTime();

function session(id, divisionId, divisionName, start, exerciseIds, opts = {}) {
  return {
    id,
    workoutPlanId: 'plan_abc',
    planName: 'Ficha ABC',
    divisionId,
    divisionName,
    startTime: new Date(start).toISOString(),
    endTime: opts.endTime ? new Date(opts.endTime).toISOString() : new Date(start).toISOString(),
    isCompleted: true,
    exercisesCompleted: exerciseIds.length,
    exerciseLogs: exerciseIds.map((exerciseId, i) => ({
      exerciseId,
      exerciseName: exerciseId,
      order: i + 1,
      skipped: !!opts.skipped,
      sets: opts.noCompletedSets
        ? [{ setNumber: 1, setType: 'working', prescribedReps: '10', actualReps: 0, actualWeightKg: 0, completed: false }]
        : [{ setNumber: 1, setType: 'working', prescribedReps: '10', actualReps: 10, actualWeightKg: 20, completed: true }],
    })),
  };
}

const PLAN = {
  id: 'plan_abc',
  name: 'Ficha ABC',
  version: 1,
  isActive: true,
  startDate: '2026-12-01',
  divisions: [
    {
      id: 'div_a',
      name: 'Treino A',
      muscleFocus: 'Peito e Tríceps',
      exercises: [
        { id: 'p1', exerciseId: 'ex_peito_supino_reto_barra', order: 1, prescribedSets: 3, prescribedReps: '10', restIntervalSeconds: 60 },
        { id: 'p2', exerciseId: 'ex_triceps_pulley_barra', order: 2, prescribedSets: 3, prescribedReps: '12', restIntervalSeconds: 60 },
      ],
    },
    {
      id: 'div_b',
      name: 'Treino B',
      muscleFocus: 'Costas e Bíceps',
      exercises: [
        { id: 'p3', exerciseId: 'ex_costas_puxada_alta_frontal', order: 1, prescribedSets: 3, prescribedReps: '10', restIntervalSeconds: 60 },
        { id: 'p4', exerciseId: 'ex_biceps_rosca_direta_barra', order: 2, prescribedSets: 3, prescribedReps: '10', restIntervalSeconds: 60 },
      ],
    },
    {
      id: 'div_c',
      name: 'Treino C',
      muscleFocus: 'Pernas',
      exercises: [
        { id: 'p5', exerciseId: 'ex_quadriceps_leg_press_45', order: 1, prescribedSets: 3, prescribedReps: '10', restIntervalSeconds: 60 },
      ],
    },
  ],
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
};

const GOAL_NONE = undefined;
const GOAL_SEG_QUA_SEX = { targetWorkoutsPerWeek: 3, preferredDays: [1, 3, 5], isActive: true };

// ---------- Treino do dia: rotação ----------

const sA = session('s1', 'div_a', 'Treino A', new Date(2026, 11, 7, 10, 0, 0), ['ex_peito_supino_reto_barra']);
const sB = session('s2', 'div_b', 'Treino B', new Date(2026, 11, 8, 10, 0, 0), ['ex_costas_puxada_alta_frontal']);
const sC = session('s3', 'div_c', 'Treino C', new Date(2026, 11, 9, 10, 0, 0), ['ex_quadriceps_leg_press_45']);

let sug = suggestTodayWorkout({ plan: PLAN, sessions: [], goalConfig: GOAL_NONE, nowMs: NOW_THU });
assert(sug.kind === 'train' && sug.division?.id === 'div_a', 'CP14-01', 'Sem histórico: sugere o Treino A (primeira divisão)', `kind=${sug.kind} divisão=${sug.division?.name}`);

sug = suggestTodayWorkout({ plan: PLAN, sessions: [sA], goalConfig: GOAL_NONE, nowMs: NOW_THU });
assert(sug.kind === 'train' && sug.division?.id === 'div_b', 'CP14-02', 'Após Treino A (seg): sugere o Treino B', `divisão=${sug.division?.name}`);

sug = suggestTodayWorkout({ plan: PLAN, sessions: [sA, sB], goalConfig: GOAL_NONE, nowMs: NOW_THU });
assert(sug.kind === 'train' && sug.division?.id === 'div_c', 'CP14-03', 'Após A e B: sugere o Treino C', `divisão=${sug.division?.name}`);

sug = suggestTodayWorkout({ plan: PLAN, sessions: [sA, sB, sC], goalConfig: { targetWorkoutsPerWeek: 5, isActive: true }, nowMs: NOW_THU });
assert(sug.kind === 'train' && sug.division?.id === 'div_a', 'CP14-04', 'Após A, B e C: rotação volta ao Treino A', `divisão=${sug.division?.name}`);

// ---------- Treino do dia: descanso e concluído ----------

sug = suggestTodayWorkout({ plan: PLAN, sessions: [sA], goalConfig: GOAL_SEG_QUA_SEX, nowMs: NOW_THU });
assert(
  sug.kind === 'rest' && sug.restReason === 'preferred-day' && sug.nextTrainingWeekdayLabel === 'sexta',
  'CP14-05',
  'Quinta fora dos dias preferidos (seg/qua/sex): hoje é descanso, próximo treino sexta',
  `kind=${sug.kind} motivo=${sug.restReason} próximo=${sug.nextTrainingWeekdayLabel}`
);

sug = suggestTodayWorkout({ plan: PLAN, sessions: [sA], goalConfig: GOAL_SEG_QUA_SEX, nowMs: NOW_WED });
assert(sug.kind === 'train' && sug.division?.id === 'div_b', 'CP14-06', 'Quarta é dia preferido: sugere treino (B)', `kind=${sug.kind} divisão=${sug.division?.name}`);

sug = suggestTodayWorkout({
  plan: PLAN,
  sessions: [sA, sB, sC],
  goalConfig: { targetWorkoutsPerWeek: 3, isActive: true },
  nowMs: NOW_THU,
});
assert(sug.kind === 'rest' && sug.restReason === 'goal-met', 'CP14-07', 'Meta semanal atingida (3/3): hoje é descanso', `kind=${sug.kind} motivo=${sug.restReason} ${sug.completedThisWeek}/${sug.targetWorkoutsPerWeek}`);

const sToday = session('s4', 'div_a', 'Treino A', new Date(2026, 11, 10, 8, 0, 0), ['ex_peito_supino_reto_barra']);
sug = suggestTodayWorkout({ plan: PLAN, sessions: [sA, sToday], goalConfig: GOAL_NONE, nowMs: NOW_THU });
assert(sug.kind === 'done-today' && sug.division?.id === 'div_b', 'CP14-08', 'Treino já feito hoje: mostra concluído e a próxima divisão (B)', `kind=${sug.kind} próxima=${sug.division?.name}`);

sug = suggestTodayWorkout({ plan: null, sessions: [], goalConfig: GOAL_NONE, nowMs: NOW_THU });
assert(sug.kind === 'no-plan' && sug.division === null, 'CP14-09', 'Sem ficha ativa: nenhum treino sugerido', `kind=${sug.kind}`);

// ---------- Recuperação muscular ----------

// Peito treinado quarta 14h → quinta 10h = 20h atrás, limiar 72h.
const sPeito20h = session('s5', 'div_a', 'Treino A', new Date(2026, 11, 9, 14, 0, 0), ['ex_peito_supino_reto_barra']);
let rec = calculateMuscleRecovery([sPeito20h], resolve, NOW_THU);
let peito = rec.find((r) => r.muscleGroup === 'peito');
assert(
  peito?.status === 'recovering' && peito.hoursUntilRecovered > 50 && peito.hoursUntilRecovered < 53,
  'CP14-10',
  'Peito treinado há 20h: em recuperação, faltando ~52h (limiar 72h)',
  `status=${peito?.status} faltam=${peito?.hoursUntilRecovered?.toFixed(1)}h`
);

// Músculo secundário também conta: supino trabalha ombros e tríceps.
const ombros = rec.find((r) => r.muscleGroup === 'ombros');
assert(ombros?.status === 'recovering', 'CP14-11', 'Ombros (secundário do supino): também em recuperação', `status=${ombros?.status}`);

// Treinado hoje de manhã: status "Treinado hoje".
rec = calculateMuscleRecovery([sToday], resolve, NOW_THU);
peito = rec.find((r) => r.muscleGroup === 'peito');
assert(peito?.status === 'today', 'CP14-12', 'Peito treinado hoje de manhã: status "Treinado hoje"', `status=${peito?.status}`);

// 50h atrás (terça 08h): ainda em recuperação (~22h restantes).
const sPeito50h = session('s6', 'div_a', 'Treino A', new Date(2026, 11, 8, 8, 0, 0), ['ex_peito_supino_reto_barra']);
rec = calculateMuscleRecovery([sPeito50h], resolve, NOW_THU);
peito = rec.find((r) => r.muscleGroup === 'peito');
assert(
  peito?.status === 'recovering' && peito.hoursUntilRecovered > 20 && peito.hoursUntilRecovered < 24,
  'CP14-13',
  'Peito treinado há 50h: em recuperação, faltando ~22h',
  `status=${peito?.status} faltam=${peito?.hoursUntilRecovered?.toFixed(1)}h`
);

// 76h atrás (segunda 06h): recuperado (limiar 72h).
const sPeito76h = session('s7', 'div_a', 'Treino A', new Date(2026, 11, 7, 6, 0, 0), ['ex_peito_supino_reto_barra']);
rec = calculateMuscleRecovery([sPeito76h], resolve, NOW_THU);
peito = rec.find((r) => r.muscleGroup === 'peito');
assert(peito?.status === 'recovered' && peito.hoursUntilRecovered === 0, 'CP14-14', 'Peito treinado há 76h: recuperado', `status=${peito?.status}`);

// Limiar menor (48h) para bíceps: 50h atrás já está recuperado.
const sBiceps50h = session('s8', 'div_b', 'Treino B', new Date(2026, 11, 8, 8, 0, 0), ['ex_biceps_rosca_direta_barra']);
rec = calculateMuscleRecovery([sBiceps50h], resolve, NOW_THU);
const biceps = rec.find((r) => r.muscleGroup === 'biceps');
assert(
  biceps?.status === 'recovered' && RECOVERY_THRESHOLD_HOURS.biceps === 48,
  'CP14-15',
  'Bíceps treinado há 50h: recuperado (limiar 48h, menor que o de peito)',
  `status=${biceps?.status} limiar=${RECOVERY_THRESHOLD_HOURS.biceps}h`
);

// Nunca treinado.
const pescoco = rec.find((r) => r.muscleGroup === 'pescoco');
assert(pescoco?.status === 'never' && pescoco.lastTrainedAtMs === null, 'CP14-16', 'Pescoço nunca treinado: status "Nunca treinado"', `status=${pescoco?.status}`);

// Sessão pulada ou sem série concluída não conta como treino.
const sSkipped = session('s9', 'div_a', 'Treino A', new Date(2026, 11, 9, 14, 0, 0), ['ex_peito_supino_reto_barra'], { skipped: true });
const sNoSets = session('s10', 'div_a', 'Treino A', new Date(2026, 11, 9, 14, 0, 0), ['ex_peito_supino_reto_barra'], { noCompletedSets: true });
rec = calculateMuscleRecovery([sSkipped, sNoSets], resolve, NOW_THU);
peito = rec.find((r) => r.muscleGroup === 'peito');
assert(peito?.status === 'never', 'CP14-17', 'Exercício pulado ou sem série concluída não conta como treino', `status=${peito?.status}`);

// Aviso de divisão com músculo em recuperação.
rec = calculateMuscleRecovery([sPeito20h], resolve, NOW_THU);
const recoveringA = getRecoveringMusclesForDivision(PLAN.divisions[0], rec, resolve);
assert(
  recoveringA.some((r) => r.muscleGroup === 'peito'),
  'CP14-18',
  'Treino A com peito em recuperação: aviso inclui Peito',
  `em recuperação: ${recoveringA.map((r) => r.label).join(', ')}`
);
const recoveringC = getRecoveringMusclesForDivision(PLAN.divisions[2], rec, resolve);
assert(recoveringC.length === 0, 'CP14-19', 'Treino C (pernas) sem músculo em recuperação: sem aviso', `avisos=${recoveringC.length}`);

// Grupos principais da divisão.
const primaryA = getDivisionPrimaryMuscles(PLAN.divisions[0], resolve);
assert(
  primaryA.includes('peito') && primaryA.includes('triceps'),
  'CP14-20',
  'Grupos principais do Treino A: Peito e Tríceps',
  `grupos=${primaryA.join(', ')}`
);

// Ordenação: menos recuperado primeiro.
const sorted = sortMuscleRecoveryByLeastRecovered(rec);
assert(
  sorted[0].status === 'recovering' && sorted[sorted.length - 1].status === 'never',
  'CP14-21',
  'Painel ordenado: em recuperação primeiro, nunca treinado por último',
  `primeiro=${sorted[0].label} (${sorted[0].status}) último=${sorted[sorted.length - 1].label}`
);

// Formatação de tempo.
assert(formatLastTrainedAt(null) === 'nunca treinado', 'CP14-22', 'Formatação: nunca treinado', formatLastTrainedAt(null));
assert(
  formatLastTrainedAt(new Date(2026, 11, 9, 14, 0, 0).getTime(), NOW_THU) === 'há 20h',
  'CP14-23',
  'Formatação: "há 20h"',
  formatLastTrainedAt(new Date(2026, 11, 9, 14, 0, 0).getTime(), NOW_THU)
);

console.log('\n================================================================================');
console.log(`TOTAL DE CENÁRIOS DO CHECKPOINT 14 EXECUTADOS: ${passCount + failCount}`);
console.log(`APROVADOS: ${passCount} | FALHAS: ${failCount}`);
console.log('================================================================================\n');

if (failCount > 0) {
  console.error('NEM TODOS OS CENÁRIOS DO CHECKPOINT 14 FORAM APROVADOS.');
  process.exit(1);
}
console.log('TODOS OS CENÁRIOS DO CHECKPOINT 14 FORAM APROVADOS COM SUCESSO!');
