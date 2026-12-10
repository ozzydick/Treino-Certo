/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP16 — Usabilidade da aba Ficha.
 *
 * Valida a lógica pura de src/utils/planQuickEdit.ts (edição rápida de um
 * exercício: atualizar sem mutar a original, validação e limites) e confere
 * no código-fonte das telas os pontos de usabilidade corrigidos: passos do
 * fluxo no estado vazio, "Nova Ficha" em destaque sem duplicação no topo
 * quando não há ficha, explicação de divisão no editor, motivo do botão
 * Salvar desabilitado e textos sem corte no seletor de exercícios.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  clampQuickEditDraft,
  updatePlanExercisePrescription,
  validateQuickEditDraft,
} from '../src/utils/planQuickEdit.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const readSrc = (rel) => readFileSync(join(__dirname, '..', rel), 'utf8');

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 16');
console.log('Usabilidade da aba Ficha');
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

function makePlan() {
  return {
    id: 'plan_1',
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
          {
            id: 'item_1',
            exerciseId: 'ex_peito_supino_reto_barra',
            order: 1,
            prescribedSets: 3,
            prescribedReps: '10-12',
            prescribedWeightKg: 20,
            restIntervalSeconds: 60,
          },
          {
            id: 'item_2',
            exerciseId: 'ex_triceps_pulley_barra',
            order: 2,
            prescribedSets: 3,
            prescribedReps: '12-15',
            prescribedWeightKg: 25,
            restIntervalSeconds: 45,
          },
        ],
      },
      {
        id: 'div_b',
        name: 'Treino B',
        muscleFocus: 'Costas e Bíceps',
        exercises: [
          {
            id: 'item_3',
            exerciseId: 'ex_costas_puxada_alta_frontal',
            order: 1,
            prescribedSets: 4,
            prescribedReps: '10-12',
            prescribedWeightKg: 40,
            restIntervalSeconds: 60,
          },
        ],
      },
    ],
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  };
}

// --- CP16-01: edição rápida atualiza só o exercício alvo -------------------
{
  const plan = makePlan();
  const updated = updatePlanExercisePrescription(plan, 'div_a', 'item_1', {
    prescribedSets: 4,
    prescribedWeightKg: 22.5,
  });
  assert(
    updated !== null &&
      updated.divisions[0].exercises[0].prescribedSets === 4 &&
      updated.divisions[0].exercises[0].prescribedWeightKg === 22.5 &&
      updated.divisions[0].exercises[0].prescribedReps === '10-12',
    'CP16-01',
    'Edição rápida atualiza séries e carga do exercício alvo',
    'item_1: 3x10-12 20kg → 4x10-12 22,5kg; reps preservadas'
  );
}

// --- CP16-02: não muta a ficha original e não toca os outros exercícios ----
{
  const plan = makePlan();
  const updated = updatePlanExercisePrescription(plan, 'div_a', 'item_1', {
    prescribedSets: 5,
    restIntervalSeconds: 90,
  });
  assert(
    updated !== null &&
      plan.divisions[0].exercises[0].prescribedSets === 3 &&
      plan.divisions[0].exercises[0].restIntervalSeconds === 60 &&
      updated.divisions[0].exercises[1].prescribedSets === 3 &&
      updated.divisions[1].exercises[0].prescribedSets === 4,
    'CP16-02',
    'Edição rápida não muta a original nem os outros exercícios',
    'Original intacta; item_2 e Treino B preservados'
  );
}

// --- CP16-03: divisão ou exercício inexistente retorna null ----------------
{
  const plan = makePlan();
  assert(
    updatePlanExercisePrescription(plan, 'div_x', 'item_1', { prescribedSets: 4 }) === null &&
      updatePlanExercisePrescription(plan, 'div_a', 'item_x', { prescribedSets: 4 }) === null,
    'CP16-03',
    'Divisão ou exercício inexistente retorna null (nada é salvo)',
    'Sem ficha corrompida por id errado'
  );
}

// --- CP16-04: validação do rascunho ---------------------------------------
{
  assert(
    validateQuickEditDraft({ sets: 3, reps: '10-12', weight: '20', rest: 60 }) === null,
    'CP16-04',
    'Rascunho válido não tem erro',
    '3x10-12 20kg 60s'
  );
  assert(
    validateQuickEditDraft({ sets: 3, reps: '   ', weight: '', rest: 60 }) !== null,
    'CP16-05',
    'Reps em branco é rejeitado com mensagem',
    'Informe as repetições'
  );
  assert(
    validateQuickEditDraft({ sets: 0, reps: '12', weight: '', rest: 60 }) !== null,
    'CP16-06',
    'Séries fora de 1–20 é rejeitado',
    'Séries deve ser entre 1 e 20'
  );
  assert(
    validateQuickEditDraft({ sets: 3, reps: '12', weight: '-5', rest: 60 }) !== null,
    'CP16-07',
    'Carga negativa é rejeitada',
    'Carga deve ser maior ou igual a 0'
  );
}

// --- CP16-08: limites (clamp) ----------------------------------------------
{
  const clamped = clampQuickEditDraft({ sets: 99, reps: '  12 ', weight: '', rest: 999 });
  assert(
    clamped.sets === 20 && clamped.reps === '12' && clamped.weightKg === undefined && clamped.rest === 600,
    'CP16-08',
    'Valores fora do limite são ajustados (séries 99→20, descanso 999→600)',
    'Carga em branco vira "sem carga definida"'
  );
}

// --- CP16-09: fluxo antecipado no estado vazio ------------------------------
{
  const view = readSrc('src/components/workout/WorkoutPlanView.tsx');
  assert(
    view.includes('Crie sua ficha') &&
      view.includes('Inicie o treino') &&
      view.includes('Registre as cargas'),
    'CP16-09',
    'Estado vazio mostra os 3 passos do fluxo (criar → iniciar → registrar)',
    'Passos 1, 2 e 3 no cartão de Nenhuma Ficha Cadastrada'
  );
  assert(
    view.includes('Uma ficha é dividida em') && view.includes('Treino A, Treino B, Treino C'),
    'CP16-10',
    'Estado vazio explica a estrutura ficha → treinos → exercícios',
    'Sem jargão: "Treino A, Treino B, Treino C"'
  );
  assert(
    view.includes('Iniciar Treino') &&
      view.includes('O botão de iniciar fica desabilitado até você ter uma ficha'),
    'CP16-11',
    'Botão de iniciar desabilitado no estado vazio, com o motivo explicado',
    'Não é um botão falso: é disabled e explica onde aparece depois'
  );
}

// --- CP16-12: hierarquia do topo, sem duplicação ----------------------------
{
  const view = readSrc('src/components/workout/WorkoutPlanView.tsx');
  const headerSection = view.slice(view.indexOf('CP16 — ação principal isolada'));
  assert(
    headerSection.includes('Nova Ficha') &&
      headerSection.includes('displayedPlan &&') &&
      !headerSection.includes('onClick={handleCreateNewPlan}\n            className="flex items-center gap-1.5 px-4'),
    'CP16-12',
    'Topo: "Nova Ficha" em destaque e ações secundárias só quando há ficha',
    'Sem ficha, Histórico/Importar/Exportar não aparecem no topo (já estão no cartão)'
  );
}

// --- CP16-13: edição rápida na lista ---------------------------------------
{
  const view = readSrc('src/components/workout/WorkoutPlanView.tsx');
  assert(
    view.includes('Edição rápida') &&
      view.includes('handleSaveQuickEdit') &&
      view.includes('updatePlanExercisePrescription') &&
      view.includes('Para reordenar, trocar ou remover o exercício, use “Editar Ficha”'),
    'CP16-13',
    'Lista da ficha tem edição rápida inline (séries/reps/carga/descanso)',
    'Botão Editar por exercício; editor completo preservado para o resto'
  );
}

// --- CP16-14: editor explica divisão e o motivo do Salvar desabilitado -----
{
  const editor = readSrc('src/components/workout/WorkoutPlanEditorModal.tsx');
  assert(
    editor.includes('Uma <strong') &&
      editor.includes('divisão</strong> é um dia de treino da') &&
      editor.includes('Treino A (peito e tríceps)'),
    'CP16-14',
    'Editor explica o que é uma divisão, sem jargão',
    'Exemplo Treino A / Treino B'
  );
  assert(
    editor.includes('Adicione ao menos 1 exercício para salvar.') &&
      editor.includes('disabled={!canSave}') &&
      editor.includes('saveBlockReason'),
    'CP16-15',
    '"Salvar Ficha" desabilitado explica o motivo',
    'Mensagem exibida no rodapé quando não dá para salvar'
  );
}

// --- CP16-16: textos sem corte no seletor ----------------------------------
{
  const selector = readSrc('src/components/workout/ExerciseSelectorModal.tsx');
  assert(
    selector.includes('line-clamp-2') &&
      !selector.includes('text-xs text-slate-400 truncate'),
    'CP16-16',
    'Seletor: descrição do exercício em até 2 linhas, sem corte de uma linha',
    'Nome sem truncate; descrição com line-clamp-2'
  );
}

console.log('\n================================================================================');
console.log(`TOTAL DE CENÁRIOS DO CHECKPOINT 16 EXECUTADOS: ${passCount + failCount}`);
console.log(`APROVADOS: ${passCount} | FALHAS: ${failCount}`);
console.log('================================================================================\n');

if (failCount > 0) {
  console.log('HOUVE FALHAS NO CHECKPOINT 16 — REVISAR ANTES DE PUBLICAR.\n');
  process.exit(1);
}
console.log('TODOS OS CENÁRIOS DO CHECKPOINT 16 FORAM APROVADOS COM SUCESSO!\n');
