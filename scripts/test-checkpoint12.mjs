/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Importação de ficha de treino.
 *
 * Valida o parser + casamento com o catálogo real usando o conteúdo REAL
 * das fichas A/B do instrutor do usuário (os 15 exercícios, com séries,
 * repetições, carga e descanso), além de CSV, JSON (ida e volta) e variações
 * de escrita ("3 x 12", "3 séries x 12 repetições", peso com vírgula).
 *
 * Não testa OCR nem PDF aqui (dependem de binários/arquivos e de rede na
 * primeira vez); o OCR é validado em runtime pelo fluxo do modal.
 * Correção 10/12/2026 (bug NotReadableError): testa a leitura única do
 * arquivo em memória e a tradução do erro de leitura para português.
 */

import { DEFAULT_EXERCISES_CATALOG } from '../src/constants/exercisesCatalog.ts';
import {
  humanizeImportError,
  importWorkoutFile,
  readFileBytes,
} from '../src/services/workoutImport/index.ts';
import {
  buildWorkoutPlanItem,
  exportWorkoutPlanJson,
  parseWorkoutCsv,
  parseWorkoutJson,
  parseWorkoutText,
} from '../src/services/workoutImport/parser.ts';
import { matchExerciseName } from '../src/services/workoutImport/matcher.ts';

console.log('================================================================================');
console.log('TREINO CERTO — AUDITORIA TÉCNICA DO CHECKPOINT 12');
console.log('Importação de Ficha (PDF/OCR/CSV/TXT/JSON) + Prévia');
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

const CATALOG = DEFAULT_EXERCISES_CATALOG;
console.log(`Catálogo carregado: ${CATALOG.length} exercícios\n`);

/** Ficha A/B real do instrutor, em texto livre (como viria de PDF com texto). */
const FICHA_TEXTO = `
Ficha de Treino
Descanso: 60 segundos entre as séries

Treino A - Peito, Ombros, Tríceps e Pernas
1. Pec Deck / Voador 3x12 35kg
2. Supino Reto Articulado Máquina 3x12 30kg
3. Elevação Lateral com Halteres 3x12 6kg
4. Tríceps Pulley Barra V 3x15 25kg
5. Leg Press 3x15 30kg
6. Cadeira Extensora Unilateral 3x10 20kg
7. Cadeira Adutora 3x12 25kg
8. Abdominal na Máquina 3x12

Treino B - Costas, Bíceps e Pernas
1. Puxada Alta Pegada Fechada 3x15 30kg
2. Remada Sentada Polia Baixa com triângulo 3x12 30kg
3. Desenvolvimento de Ombros na Máquina 3x12 15kg
4. Rosca Martelo com Halteres alternada 3x12 9kg
5. Agachamento Sumô 3x15 18kg
6. Cadeira Extensora 3x15 45kg
7. Panturrilha Sentado 3x15 20kg
`;

const EXPECTED = [
  // [divisão, nome no arquivo, id esperado, séries, reps, carga]
  ['Treino A', 'Pec Deck / Voador', 'ex_peito_crucifixo_peck_deck', 3, '12', 35],
  ['Treino A', 'Supino Reto Articulado Máquina', 'ex_peito_supino_maquina', 3, '12', 30],
  ['Treino A', 'Elevação Lateral com Halteres', 'ex_ombros_elevacao_lateral_halteres', 3, '12', 6],
  ['Treino A', 'Tríceps Pulley Barra V', 'ex_triceps_pulley_barra', 3, '15', 25],
  ['Treino A', 'Leg Press', 'ex_quadriceps_leg_press_45', 3, '15', 30],
  ['Treino A', 'Cadeira Extensora Unilateral', 'ex_quadriceps_cadeira_extensora_unilateral', 3, '10', 20],
  ['Treino A', 'Cadeira Adutora', 'ex_adutores_abdutores_aducao_cadeira_adutora', 3, '12', 25],
  ['Treino A', 'Abdominal na Máquina', 'ex_abdomen_abdominal_maquina', 3, '12', undefined],
  ['Treino B', 'Puxada Alta Pegada Fechada', 'ex_costas_puxada_alta_pegada_fechada', 3, '15', 30],
  ['Treino B', 'Remada Sentada Polia Baixa com triângulo', 'ex_costas_remada_baixa_triangulo', 3, '12', 30],
  ['Treino B', 'Desenvolvimento de Ombros na Máquina', 'ex_ombros_desenvolvimento_maquina', 3, '12', 15],
  ['Treino B', 'Rosca Martelo com Halteres alternada', 'ex_biceps_rosca_martelo_halteres', 3, '12', 9],
  ['Treino B', 'Agachamento Sumô', 'ex_quadriceps_agachamento_sumo_halter', 3, '15', 18],
  ['Treino B', 'Cadeira Extensora', 'ex_quadriceps_cadeira_extensora', 3, '15', 45],
  ['Treino B', 'Panturrilha Sentado', 'ex_panturrilhas_sentado_maquina', 3, '15', 20],
];

async function runCheckpoint12TestSuite() {
  // 1. Texto livre: divisões e contagem
  const parsed = parseWorkoutText(FICHA_TEXTO, CATALOG, {
    source: 'txt',
    sourceFileName: 'ficha.txt',
  });
  assert(
    parsed.divisions.length === 2,
    'CP12-01',
    'Texto livre: 2 divisões detectadas (Treino A e Treino B)',
    `Divisões: ${parsed.divisions.map((d) => d.name).join(', ')}`
  );
  const allRows = parsed.divisions.flatMap((d) => d.exercises);
  assert(
    allRows.length === 15,
    'CP12-02',
    'Texto livre: 15 exercícios extraídos',
    `Encontrados: ${allRows.length}`
  );

  // 2. Casamento + prescrição dos 15 exercícios reais
  let matchedCount = 0;
  for (const [divisionName, rawName, expectedId, sets, reps, weight] of EXPECTED) {
    const division = parsed.divisions.find((d) => d.name === divisionName);
    const row = division?.exercises.find((e) => e.rawName === rawName);
    const ok =
      row &&
      row.status === 'matched' &&
      row.matchedExerciseId === expectedId &&
      row.prescribedSets === sets &&
      row.prescribedReps === reps &&
      row.prescribedWeightKg === weight &&
      row.restIntervalSeconds === 60;
    if (ok) matchedCount++;
    assert(
      Boolean(ok),
      `CP12-03-${rawName.slice(0, 18)}`,
      `Casamento: "${rawName}" → ${expectedId} (${sets}x${reps}${weight ? ` ${weight}kg` : ''}, 60s)`,
      row
        ? `Obtido: id=${row.matchedExerciseId} status=${row.status} ${row.prescribedSets}x${row.prescribedReps} ${row.prescribedWeightKg ?? '—'}kg ${row.restIntervalSeconds}s`
        : 'Linha não encontrada na divisão'
    );
  }
  assert(
    matchedCount === 15,
    'CP12-04',
    'Texto livre: 15/15 exercícios das fichas A/B casados automaticamente',
    `Casados: ${matchedCount}/15 — nenhum precisa de correção manual na prévia`
  );

  // 3. Casamento direto (sem parser) — os nomes difíceis isoladamente
  const hardCases = [
    ['Pec Deck / Voador', 'ex_peito_crucifixo_peck_deck'],
    ['Cadeira Adutora', 'ex_adutores_abdutores_aducao_cadeira_adutora'],
    ['Tríceps Pulley Barra V', 'ex_triceps_pulley_barra'],
    ['Remada Sentada Polia Baixa com triângulo', 'ex_costas_remada_baixa_triangulo'],
    ['Panturrilha Sentado', 'ex_panturrilhas_sentado_maquina'],
  ];
  for (const [rawName, expectedId] of hardCases) {
    const result = matchExerciseName(rawName, CATALOG);
    assert(
      result.best?.exerciseId === expectedId && result.resolution !== 'unmatched',
      `CP12-05-${rawName.slice(0, 14)}`,
      `Matcher isolado: "${rawName}" → ${expectedId}`,
      `Obtido: ${result.best?.exerciseId} (${result.resolution}, score ${result.best?.score})`
    );
  }

  // 4. Nome inventado não casa silenciosamente
  const unknown = matchExerciseName('Xablau Giratório Invertido', CATALOG);
  assert(
    unknown.resolution === 'unmatched' || (unknown.best?.score ?? 0) < 0.62,
    'CP12-06',
    'Nome desconhecido NÃO é casado automaticamente (fica para correção manual)',
    `Resolução: ${unknown.resolution}, melhor score: ${unknown.best?.score ?? '—'}`
  );

  // 5. Variações de escrita
  const variants = parseWorkoutText(
    [
      'Treino A',
      'Supino Reto na Máquina - 3 x 12 - 30 kg - descanso 60s',
      'Elevação Lateral com Halteres: 3 séries x 12 repetições, 6,5kg',
      'Leg Press 4x10-12 120kg intervalo 90 seg',
    ].join('\n'),
    CATALOG,
    { source: 'txt', sourceFileName: 'variacoes.txt' }
  );
  const variantRows = variants.divisions[0]?.exercises || [];
  assert(
    variantRows.length === 3 &&
      variantRows[0].prescribedSets === 3 &&
      variantRows[0].prescribedReps === '12' &&
      variantRows[0].prescribedWeightKg === 30 &&
      variantRows[1].prescribedWeightKg === 6.5 &&
      variantRows[2].prescribedSets === 4 &&
      variantRows[2].prescribedReps === '10-12' &&
      variantRows[2].restIntervalSeconds === 90,
    'CP12-07',
    'Variações de escrita: "3 x 12", "3 séries x 12 repetições", "6,5kg", "4x10-12", "intervalo 90 seg"',
    variantRows.map((r) => `${r.name}: ${r.prescribedSets}x${r.prescribedReps} ${r.prescribedWeightKg ?? '—'}kg ${r.restIntervalSeconds}s`).join(' | ')
  );

  // 6. CSV com cabeçalho
  const csv = [
    'Treino;Exercício;Séries;Repetições;Carga;Descanso',
    'Treino A;Pec Deck / Voador;3;12;35;60',
    'Treino A;Leg Press;3;15;30;60',
    'Treino B;Puxada Alta Pegada Fechada;3;15;30;60',
  ].join('\n');
  const csvParsed = parseWorkoutCsv(csv, CATALOG, {
    source: 'csv',
    sourceFileName: 'ficha.csv',
  });
  const csvRows = csvParsed.divisions.flatMap((d) => d.exercises);
  assert(
    csvParsed.divisions.length === 2 &&
      csvRows.length === 3 &&
      csvRows.every((r) => r.status === 'matched'),
    'CP12-08',
    'CSV com cabeçalho: 2 divisões, 3 exercícios, todos casados',
    csvRows.map((r) => `${r.name} → ${r.matchedExerciseId}`).join(' | ')
  );

  // 7. JSON: ida e volta (exportar → importar)
  const built = buildWorkoutPlanItem(parsed, {
    isActive: false,
    sourceFileName: 'ficha.txt',
  });
  assert(
    built.divisions.length === 2 &&
      built.divisions.flatMap((d) => d.exercises).length === 15 &&
      built.divisions[0].exercises[0].exerciseId === 'ex_peito_crucifixo_peck_deck',
    'CP12-09',
    'buildWorkoutPlanItem: ficha válida com 15 exercícios e ids do catálogo',
    `Plano: ${built.name} — ${built.divisions.map((d) => `${d.name}: ${d.exercises.length}`).join(', ')}`
  );
  const jsonText = exportWorkoutPlanJson(built);
  const roundTrip = parseWorkoutJson(jsonText, CATALOG, {
    source: 'json',
    sourceFileName: 'ficha.json',
  });
  const roundTripRows = roundTrip.divisions.flatMap((d) => d.exercises);
  assert(
    roundTrip.divisions.length === 2 &&
      roundTripRows.length === 15 &&
      roundTripRows.every((r) => r.status === 'matched'),
    'CP12-10',
    'JSON exportado é importado de volta: 15/15 exercícios casados',
    `Divisões: ${roundTrip.divisions.map((d) => d.name).join(', ')}`
  );

  // 8. JSON simplificado por nome
  const simpleJson = JSON.stringify({
    name: 'Ficha do Instrutor',
    divisions: [
      {
        name: 'Treino A',
        exercises: [{ name: 'Cadeira Adutora', sets: 3, reps: '12', weightKg: 25, restSeconds: 60 }],
      },
    ],
  });
  const simpleParsed = parseWorkoutJson(simpleJson, CATALOG, {
    source: 'json',
    sourceFileName: 'simples.json',
  });
  assert(
    simpleParsed.divisions[0]?.exercises[0]?.matchedExerciseId ===
      'ex_adutores_abdutores_aducao_cadeira_adutora',
    'CP12-11',
    'JSON simplificado por nome: "Cadeira Adutora" casa com Adução de quadril na cadeira adutora',
    `Obtido: ${simpleParsed.divisions[0]?.exercises[0]?.matchedExerciseId}`
  );

  // 9. JSON inválido rejeitado com mensagem clara
  let jsonError = '';
  try {
    parseWorkoutJson('{"foo": 1}', CATALOG, { source: 'json', sourceFileName: 'ruim.json' });
  } catch (e) {
    jsonError = e instanceof Error ? e.message : String(e);
  }
  assert(
    jsonError.length > 0,
    'CP12-12',
    'JSON sem ficha válida é rejeitado com erro claro',
    jsonError
  );

  // 10. Exercício sem prescrição usa padrão e avisa (não quebra)
  const noRx = parseWorkoutText('Treino A\nSupino Reto na Máquina\n', CATALOG, {
    source: 'txt',
    sourceFileName: 'sem-prescricao.txt',
  });
  const noRxRow = noRx.divisions[0]?.exercises[0];
  assert(
    noRxRow?.prescribedSets === 3 &&
      noRxRow?.prescribedReps === '10-12' &&
      noRx.warnings.length > 0,
    'CP12-13',
    'Linha sem séries/reps usa 3x10-12 e gera aviso para revisar na prévia',
    `Obtido: ${noRxRow?.prescribedSets}x${noRxRow?.prescribedReps} — avisos: ${noRx.warnings.length}`
  );

  // 11. Leitura única em memória + erro de leitura traduzido (bug 10/12/2026)
  // 11a. importWorkoutFile a partir de um File real: lê os bytes uma vez e
  // casa os 15/15 exercícios (mesmo caminho usado pelo modal).
  let readCalls = 0;
  const countingFile = new File([FICHA_TEXTO], 'ficha.txt', { type: 'text/plain' });
  const originalArrayBuffer = countingFile.arrayBuffer.bind(countingFile);
  countingFile.arrayBuffer = async () => {
    readCalls++;
    return originalArrayBuffer();
  };
  const fromFile = await importWorkoutFile(countingFile, CATALOG);
  const fromFileRows = fromFile.divisions.flatMap((d) => d.exercises);
  assert(
    fromFileRows.length === 15 &&
      fromFileRows.every((r) => r.status === 'matched') &&
      readCalls === 1,
    'CP12-14',
    'importWorkoutFile (File): arquivo lido UMA única vez e 15/15 exercícios casados',
    `Leituras do arquivo: ${readCalls} — casados: ${fromFileRows.filter((r) => r.status === 'matched').length}/15`
  );

  // 11b. Referência expirada (Android/Drive): arrayBuffer lança
  // NotReadableError com a mensagem em inglês do navegador.
  const expiredFile = new File(['x'], 'ficha.txt', { type: 'text/plain' });
  expiredFile.arrayBuffer = async () => {
    throw new DOMException(
      'The requested file could not be read, typically due to permission problems that have occurred after a reference to a file was acquired.',
      'NotReadableError'
    );
  };
  let expiredError = '';
  try {
    await importWorkoutFile(expiredFile, CATALOG);
  } catch (e) {
    expiredError = e instanceof Error ? e.message : String(e);
  }
  assert(
    expiredError.includes('Salve o arquivo') &&
      expiredError.includes('Downloads') &&
      !expiredError.includes('could not be read'),
    'CP12-15',
    'Referência expirada (NotReadableError): erro traduzido para português, com orientação',
    expiredError
  );

  // 11c. humanizeImportError com a mensagem crua em inglês.
  const humanized = humanizeImportError(
    new Error('The requested file could not be read, typically due to permission problems.')
  );
  assert(
    humanized.includes('Não consegui ler o arquivo') && !humanized.includes('could not be read'),
    'CP12-16',
    'humanizeImportError: mensagem em inglês do navegador vira português',
    humanized
  );

  // 11d. readFileBytes lê uma única vez (sem reler em etapas posteriores).
  const onceBlob = new Blob(['Treino A\nLeg Press 3x15 30kg\n']);
  let onceCalls = 0;
  const countedBlob = new Blob(['Treino A\nLeg Press 3x15 30kg\n']);
  const blobArrayBuffer = countedBlob.arrayBuffer.bind(countedBlob);
  countedBlob.arrayBuffer = async () => {
    onceCalls++;
    return blobArrayBuffer();
  };
  const onceBytes = await readFileBytes(countedBlob);
  assert(
    onceCalls === 1 && onceBytes.byteLength > 0 && onceBlob.size === onceBytes.byteLength,
    'CP12-17',
    'readFileBytes: uma única leitura do arquivo, bytes em memória',
    `Leituras: ${onceCalls}, bytes: ${onceBytes.byteLength}`
  );

  console.log('\n================================================================================');
  console.log(`TOTAL DE CENÁRIOS DO CHECKPOINT 12 EXECUTADOS: ${passCount + failCount}`);
  console.log(`APROVADOS: ${passCount} | FALHAS: ${failCount}`);
  console.log('================================================================================');

  if (failCount > 0) {
    console.error('\nHOUVE REPROVAÇÕES NOS TESTES DO CHECKPOINT 12!');
    process.exit(1);
  } else {
    console.log('\nTODOS OS CENÁRIOS DO CHECKPOINT 12 FORAM APROVADOS COM SUCESSO!');
  }
}

runCheckpoint12TestSuite().catch((err) => {
  console.error('Erro fatal no teste do Checkpoint 12:', err);
  process.exit(1);
});
