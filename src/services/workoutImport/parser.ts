/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Parser de ficha de treino a partir de texto livre, CSV ou JSON.
 *
 * Aceita as formas que um instrutor costuma escrever:
 * - "Pec Deck / Voador 3x12 35kg"
 * - "Supino Reto Articulado Máquina — 3 x 12 — 30 kg — descanso 60s"
 * - "3 séries x 12 repetições, 25kg, intervalo 60 seg"
 * - Divisões por "Treino A", "A - Peito, Ombros e Tríceps", "TREINO B:" etc.
 * - Descanso global ("Descanso: 60 segundos entre as séries") vale para os
 *   exercícios seguintes até outra indicação.
 *
 * Nada é salvo aqui: o resultado vai para a prévia, onde o usuário revisa
 * e corrige antes de salvar.
 */

import type { ExerciseItem, WorkoutDivision, WorkoutPlanExercise, WorkoutPlanItem } from '../../types';
import { matchExerciseName, normalizeText } from './matcher';
import type {
  ExportedWorkoutPlanJson,
  ParsedDivision,
  ParsedExercise,
  ParsedWorkoutPlan,
  ImportSourceKind,
} from './types';

export const DEFAULT_REST_SECONDS = 60;
export const DEFAULT_SETS = 3;
export const DEFAULT_REPS = '10-12';

const DIVISION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

function makeRowId(): string {
  return `row_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

function makeDivisionId(): string {
  return `div_import_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

interface ExtractedPrescription {
  sets?: number;
  reps?: string;
  weightKg?: number;
  restSeconds?: number;
}

/** Remove prefixos de numeração ("1.", "1)", "1 -", "•") do início da linha. */
function stripLeadingNumber(line: string): string {
  return line.replace(/^\s*(?:\d{1,2}\s*[.)\-–—]\s*|[-•·]\s+)/, '').trim();
}

/**
 * Extrai séries/reps/carga/descanso de uma linha e devolve o que sobrou
 * (o nome do exercício) mais a prescrição encontrada.
 */
export function extractPrescription(rawLine: string): {
  name: string;
  prescription: ExtractedPrescription;
} {
  let line = stripLeadingNumber(rawLine);
  const prescription: ExtractedPrescription = {};

  // Descanso: "descanso 60s", "intervalo 60 seg", "60s de descanso", "rest 60s"
  const restPatterns = [
    /(?:descanso|intervalo|pausa|rest)\s*(?:de\s*)?(\d{1,3})\s*(?:s|seg|segundos?)\b/i,
    /\b(\d{1,3})\s*(?:s|seg|segundos?)\s*(?:de\s*)?(?:descanso|intervalo|pausa)\b/i,
  ];
  for (const pattern of restPatterns) {
    const match = line.match(pattern);
    if (match) {
      prescription.restSeconds = parseInt(match[1], 10);
      line = line.replace(match[0], ' ').trim();
      break;
    }
  }

  // Séries x repetições: "3x12", "3 x 12", "3x10-12", "3 séries x 12 reps",
  // "3 series de 12", "3x12 repetições". Atenção: não confundir "45°" com séries,
  // nem o traço separador ("3 x 12 - 30 kg") com intervalo de reps ("10-12"):
  // o número após o traço só é intervalo se NÃO for seguido de "kg".
  const setsRepsPatterns = [
    /(\d{1,2})\s*(?:s[eé]ries?|sets?)\s*(?:x|de|\*)\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3})(?!\d)(?!\s*kg\b))?\s*(?:repeti[cç][oõ]es|repeti[cç][aã]o|reps?)?/i,
    /(\d{1,2})\s*[x×\*]\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3})(?!\d)(?!\s*kg\b))?\s*(?:repeti[cç][oõ]es|repeti[cç][aã]o|reps?)?/i,
  ];
  for (const pattern of setsRepsPatterns) {
    const match = line.match(pattern);
    if (match) {
      prescription.sets = parseInt(match[1], 10);
      prescription.reps = match[3] ? `${match[2]}-${match[3]}` : match[2];
      line = line.replace(match[0], ' ').trim();
      break;
    }
  }

  // Carga: "35kg", "35 kg", "30,5 kg", "peso: 20kg"
  const weightMatch = line.match(/(?:peso\s*(?:de\s*)?)?(\d{1,3}(?:[.,]\d{1,2})?)\s*kg\b/i);
  if (weightMatch) {
    prescription.weightKg = parseFloat(weightMatch[1].replace(',', '.'));
    line = line.replace(weightMatch[0], ' ').trim();
  }

  // Limpa separadores e sobras ("-", "—", ":", parênteses vazios, vírgulas soltas).
  let name = line
    .replace(/\s*[-–—:|]\s*$/g, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[,;:\-–—\s]+|[,;:\-–—\s]+$/g, '')
    .trim();

  return { name, prescription };
}

/** Detecta "Treino A", "A - Peito...", "Divisão B: ..." e devolve letra + foco. */
export function parseDivisionHeader(line: string): { letter: string; focus: string } | null {
  const cleaned = stripLeadingNumber(line);
  let match = cleaned.match(/^treino\s+([A-G])\b\s*[-–—:.]?\s*(.*)$/i);
  if (match) return { letter: match[1].toUpperCase(), focus: (match[2] || '').trim() };
  match = cleaned.match(/^divis[aã]o\s+([A-G])\b\s*[-–—:.]?\s*(.*)$/i);
  if (match) return { letter: match[1].toUpperCase(), focus: (match[2] || '').trim() };
  match = cleaned.match(/^([A-G])\s*[-–—:.)]\s+(.+)$/);
  if (match && match[2].length > 1) {
    return { letter: match[1].toUpperCase(), focus: match[2].trim() };
  }
  return null;
}

/** Linha de descanso global ("Descanso: 60 segundos", "Intervalo 60s"). */
function parseGlobalRest(line: string): number | null {
  const match = line.match(
    /^(?:descanso|intervalo|pausa)\s*[:\-–—]?\s*(?:entre\s+(?:as\s+)?s[eé]ries\s*)?(?:de\s*)?(\d{1,3})\s*(?:s|seg|segundos?)\b/i
  );
  return match ? parseInt(match[1], 10) : null;
}

const SKIP_LINE_PATTERNS = [
  /^(ficha\s+de\s+treino|treino\s+de\s+muscula[cç][aã]o|plano\s+de\s+treino)\b/i,
  /^(aluno|instrutor|academia|data|validade|objetivo)\s*:/i,
  /^p[aá]gina\s+\d+/i,
  /^\d+\s*$/,
  /^(aquecimento|alongamento)\b/i,
  /^(descanso|intervalo|pausa)\b/i,
];

function shouldSkipLine(line: string): boolean {
  return SKIP_LINE_PATTERNS.some((pattern) => pattern.test(line));
}

export interface ParseTextOptions {
  source: ImportSourceKind;
  sourceFileName: string;
  planName?: string;
}

/**
 * Converte texto livre (PDF, TXT ou OCR) em uma ficha estruturada, casando
 * cada exercício com o catálogo.
 */
export function parseWorkoutText(
  text: string,
  catalog: readonly ExerciseItem[],
  options: ParseTextOptions
): ParsedWorkoutPlan {
  const warnings: string[] = [];
  const divisions: ParsedDivision[] = [];
  let currentDivision: ParsedDivision | null = null;
  let globalRest = DEFAULT_REST_SECONDS;
  let lineCount = 0;

  const ensureDivision = (letter?: string, focus?: string): ParsedDivision => {
    const name = letter ? `Treino ${letter}` : `Treino ${DIVISION_LETTERS[divisions.length] || divisions.length + 1}`;
    const existing = divisions.find((d) => d.name === name);
    if (existing) {
      currentDivision = existing;
      return existing;
    }
    const division: ParsedDivision = {
      id: makeDivisionId(),
      name,
      muscleFocus: focus || 'Geral',
      exercises: [],
    };
    divisions.push(division);
    currentDivision = division;
    return division;
  };

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    lineCount++;

    const divisionHeader = parseDivisionHeader(line);
    if (divisionHeader) {
      ensureDivision(divisionHeader.letter, divisionHeader.focus);
      continue;
    }

    const globalRestValue = parseGlobalRest(line);
    if (globalRestValue !== null) {
      globalRest = globalRestValue;
      continue;
    }

    if (shouldSkipLine(line)) continue;

    const { name, prescription } = extractPrescription(line);
    if (!name || name.length < 2) continue;
    // Linhas que são só números ou só "kg"/"s" não são exercícios.
    if (/^[\d\s.,x×\-–—kgse]+$/i.test(name)) continue;

    const division = currentDivision || ensureDivision();
    const match = matchExerciseName(name, catalog);
    const hasPrescription = prescription.sets !== undefined || prescription.reps !== undefined;
    if (!hasPrescription) {
      warnings.push(
        `"${name}": sem séries/repetições no arquivo — usado ${DEFAULT_SETS}x${DEFAULT_REPS}. Confira na prévia.`
      );
    }
    division.exercises.push({
      rowId: makeRowId(),
      rawName: name,
      name,
      prescribedSets: prescription.sets ?? DEFAULT_SETS,
      prescribedReps: prescription.reps ?? DEFAULT_REPS,
      prescribedWeightKg: prescription.weightKg,
      restIntervalSeconds: prescription.restSeconds ?? globalRest,
      matchedExerciseId: match.best?.exerciseId,
      matchScore: match.best?.score,
      matchCandidates: match.candidates,
      status:
        match.resolution === 'alias' || match.resolution === 'auto'
          ? 'matched'
          : match.resolution === 'ambiguous'
            ? 'ambiguous'
            : 'unmatched',
    });
  }

  if (lineCount === 0 || divisions.every((d) => d.exercises.length === 0)) {
    warnings.push('Não foi possível identificar nenhum exercício no arquivo.');
  }
  const unmatched = divisions.flatMap((d) => d.exercises).filter((e) => e.status === 'unmatched');
  if (unmatched.length > 0) {
    warnings.push(
      `${unmatched.length} ${unmatched.length === 1 ? 'exercício não foi reconhecido' : 'exercícios não foram reconhecidos'} e precisam ser escolhidos manualmente na prévia.`
    );
  }

  return {
    name: options.planName || 'Ficha importada',
    divisions,
    source: options.source,
    sourceFileName: options.sourceFileName,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// CSV
// ---------------------------------------------------------------------------

function splitCsvLine(line: string): string[] {
  const delimiter = line.includes(';') ? ';' : ',';
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells.map((cell) => cell.replace(/^"|"$/g, '').trim());
}

const CSV_HEADER_ALIASES: Record<string, string> = {
  exercicio: 'name',
  exercise: 'name',
  nome: 'name',
  treino: 'division',
  divisao: 'division',
  division: 'division',
  series: 'sets',
  sets: 'sets',
  repeticoes: 'reps',
  reps: 'reps',
  repeticao: 'reps',
  carga: 'weight',
  peso: 'weight',
  weight: 'weight',
  descanso: 'rest',
  rest: 'rest',
  intervalo: 'rest',
  observacoes: 'notes',
  notas: 'notes',
  notes: 'notes',
};

function headerKey(cell: string): string {
  return CSV_HEADER_ALIASES[normalizeText(cell)] || normalizeText(cell);
}

/**
 * CSV com cabeçalho (Exercício;Séries;Repetições;Carga;Descanso;Treino) ou
 * posicional: [Exercício, Séries, Reps, Carga, Descanso] com Treino opcional
 * como primeira coluna quando há 6 colunas.
 */
export function parseWorkoutCsv(
  text: string,
  catalog: readonly ExerciseItem[],
  options: ParseTextOptions
): ParsedWorkoutPlan {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length === 0) {
    return { name: options.planName || 'Ficha importada', divisions: [], source: options.source, sourceFileName: options.sourceFileName, warnings: ['Arquivo CSV vazio.'] };
  }

  const firstRow = splitCsvLine(lines[0]);
  const hasHeader = firstRow.some((cell) => headerKey(cell) === 'name');
  const headers = hasHeader ? firstRow.map(headerKey) : [];
  const dataLines = hasHeader ? lines.slice(1) : lines;

  const divisions: ParsedDivision[] = [];
  const warnings: string[] = [];
  let currentDivision: ParsedDivision | null = null;

  const ensureDivision = (divisionName?: string): ParsedDivision => {
    const name = divisionName?.trim() || `Treino ${DIVISION_LETTERS[divisions.length] || divisions.length + 1}`;
    const existing = divisions.find((d) => d.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      currentDivision = existing;
      return existing;
    }
    const division: ParsedDivision = { id: makeDivisionId(), name, muscleFocus: 'Geral', exercises: [] };
    divisions.push(division);
    currentDivision = division;
    return division;
  };

  for (const line of dataLines) {
    const cells = splitCsvLine(line);
    if (cells.every((cell) => !cell)) continue;

    let row: Record<string, string> = {};
    if (hasHeader) {
      headers.forEach((key, index) => {
        row[key] = cells[index] || '';
      });
    } else if (cells.length >= 6) {
      row = { division: cells[0], name: cells[1], sets: cells[2], reps: cells[3], weight: cells[4], rest: cells[5] };
    } else {
      row = { name: cells[0] || '', sets: cells[1] || '', reps: cells[2] || '', weight: cells[3] || '', rest: cells[4] || '' };
    }

    const name = (row.name || '').trim();
    if (!name) continue;
    const divisionHeader = parseDivisionHeader(name);
    if (divisionHeader && !row.sets && !row.reps) {
      ensureDivision(`Treino ${divisionHeader.letter}`);
      continue;
    }

    const division = currentDivision || ensureDivision(row.division);
    if (row.division) {
      const header = parseDivisionHeader(row.division);
      if (header) ensureDivision(`Treino ${header.letter}`);
      else if (row.division.trim()) ensureDivision(row.division);
    }

    const sets = parseInt(row.sets, 10);
    const weight = row.weight ? parseFloat(row.weight.replace(',', '.').replace(/kg/i, '')) : undefined;
    const rest = row.rest ? parseInt(row.rest.replace(/\D/g, ''), 10) : undefined;
    const match = matchExerciseName(name, catalog);
    const target = currentDivision || division;
    target.exercises.push({
      rowId: makeRowId(),
      rawName: name,
      name,
      prescribedSets: Number.isFinite(sets) && sets > 0 ? sets : DEFAULT_SETS,
      prescribedReps: (row.reps || '').trim() || DEFAULT_REPS,
      prescribedWeightKg: Number.isFinite(weight) ? weight : undefined,
      restIntervalSeconds: Number.isFinite(rest) && (rest as number) > 0 ? (rest as number) : DEFAULT_REST_SECONDS,
      instructorNotes: (row.notes || '').trim() || undefined,
      matchedExerciseId: match.best?.exerciseId,
      matchScore: match.best?.score,
      matchCandidates: match.candidates,
      status:
        match.resolution === 'alias' || match.resolution === 'auto'
          ? 'matched'
          : match.resolution === 'ambiguous'
            ? 'ambiguous'
            : 'unmatched',
    });
  }

  return {
    name: options.planName || 'Ficha importada',
    divisions,
    source: options.source,
    sourceFileName: options.sourceFileName,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// JSON (formato próprio de exportação + variações simplificadas)
// ---------------------------------------------------------------------------

interface JsonExerciseInput {
  name?: string;
  exerciseId?: string;
  sets?: number;
  prescribedSets?: number;
  reps?: string;
  prescribedReps?: string;
  weightKg?: number;
  prescribedWeightKg?: number;
  restSeconds?: number;
  restIntervalSeconds?: number;
  instructorNotes?: string;
  notes?: string;
}

interface JsonDivisionInput {
  name?: string;
  muscleFocus?: string;
  exercises?: JsonExerciseInput[];
}

function jsonExerciseToParsed(
  input: JsonExerciseInput,
  catalog: readonly ExerciseItem[]
): ParsedExercise | null {
  const name = (input.name || '').trim();
  const byId = input.exerciseId ? catalog.find((ex) => ex.id === input.exerciseId) : undefined;
  const displayName = name || byId?.name || '';
  if (!displayName && !byId) return null;
  const match = byId
    ? { best: { exerciseId: byId.id, exerciseName: byId.name, score: 1 }, candidates: [], resolution: 'auto' as const }
    : matchExerciseName(displayName, catalog);
  const sets = input.sets ?? input.prescribedSets;
  const reps = input.reps ?? input.prescribedReps;
  const weight = input.weightKg ?? input.prescribedWeightKg;
  const rest = input.restSeconds ?? input.restIntervalSeconds;
  return {
    rowId: makeRowId(),
    rawName: displayName,
    name: displayName,
    prescribedSets: typeof sets === 'number' && sets > 0 ? sets : DEFAULT_SETS,
    prescribedReps: reps ? String(reps) : DEFAULT_REPS,
    prescribedWeightKg: typeof weight === 'number' ? weight : undefined,
    restIntervalSeconds: typeof rest === 'number' && rest > 0 ? rest : DEFAULT_REST_SECONDS,
    instructorNotes: input.instructorNotes || input.notes || undefined,
    matchedExerciseId: match.best?.exerciseId,
    matchScore: match.best?.score,
    matchCandidates: match.candidates,
    status:
      match.resolution === 'alias' || match.resolution === 'auto'
        ? 'matched'
        : match.resolution === 'ambiguous'
          ? 'ambiguous'
          : 'unmatched',
  };
}

/**
 * Aceita:
 * - o JSON exportado pelo próprio app ({ kind: 'workout-plan', plan: WorkoutPlanItem })
 * - um backup do app ({ workoutPlans: [...] }) — usa a ficha ativa ou a primeira
 * - uma ficha simplificada ({ name, divisions: [{ name, exercises: [{ name, sets, reps, ... }] }] })
 * - um array de divisões
 */
export function parseWorkoutJson(
  text: string,
  catalog: readonly ExerciseItem[],
  options: ParseTextOptions
): ParsedWorkoutPlan {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Arquivo JSON inválido: não foi possível ler o conteúdo.');
  }

  let planData: { name?: string; divisions?: JsonDivisionInput[] } | null = null;
  if (Array.isArray(data)) {
    planData = { divisions: data as JsonDivisionInput[] };
  } else if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (obj.plan && typeof obj.plan === 'object') {
      const plan = obj.plan as { name?: string; divisions?: JsonDivisionInput[] };
      planData = plan;
    } else if (Array.isArray(obj.workoutPlans) && obj.workoutPlans.length > 0) {
      const plans = obj.workoutPlans as { isActive?: boolean; name?: string; divisions?: JsonDivisionInput[] }[];
      planData = plans.find((p) => p.isActive) || plans[0];
    } else if (Array.isArray(obj.divisions)) {
      planData = obj as { name?: string; divisions?: JsonDivisionInput[] };
    }
  }
  if (!planData || !Array.isArray(planData.divisions) || planData.divisions.length === 0) {
    throw new Error('JSON sem ficha válida: esperado { name, divisions: [...] } ou o JSON exportado pelo app.');
  }

  const divisions: ParsedDivision[] = [];
  for (const divisionInput of planData.divisions) {
    const division: ParsedDivision = {
      id: makeDivisionId(),
      name: (divisionInput.name || `Treino ${DIVISION_LETTERS[divisions.length] || divisions.length + 1}`).trim(),
      muscleFocus: (divisionInput.muscleFocus || 'Geral').trim(),
      exercises: [],
    };
    for (const exerciseInput of divisionInput.exercises || []) {
      const parsed = jsonExerciseToParsed(exerciseInput, catalog);
      if (parsed) division.exercises.push(parsed);
    }
    if (division.exercises.length > 0) divisions.push(division);
  }
  if (divisions.length === 0) {
    throw new Error('JSON sem exercícios: nenhuma divisão com exercícios foi encontrada.');
  }
  return {
    name: (planData.name || options.planName || 'Ficha importada').trim(),
    divisions,
    source: 'json',
    sourceFileName: options.sourceFileName,
    warnings: [],
  };
}

// ---------------------------------------------------------------------------
// Construção / exportação da WorkoutPlanItem
// ---------------------------------------------------------------------------

export interface BuildPlanOptions {
  /** Ativar a ficha importada (só quando não há nenhuma ficha, ou o usuário pedir). */
  isActive: boolean;
  sourceFileName: string;
}

/** Converte a ficha revisada na prévia em WorkoutPlanItem pronta para savePlan. */
export function buildWorkoutPlanItem(
  parsed: ParsedWorkoutPlan,
  options: BuildPlanOptions
): WorkoutPlanItem {
  const nowIso = new Date().toISOString();
  const divisions: WorkoutDivision[] = parsed.divisions
    .filter((division) => division.exercises.length > 0)
    .map((division) => ({
      id: division.id,
      name: division.name,
      muscleFocus: division.muscleFocus,
      exercises: division.exercises
        .filter((ex) => ex.matchedExerciseId)
        .map((ex, index): WorkoutPlanExercise => ({
          id: `ex_item_${Date.now()}_${index}_${Math.random().toString(36).substring(2, 6)}`,
          exerciseId: ex.matchedExerciseId as string,
          order: index + 1,
          prescribedSets: ex.prescribedSets,
          prescribedReps: ex.prescribedReps,
          prescribedWeightKg: ex.prescribedWeightKg,
          restIntervalSeconds: ex.restIntervalSeconds,
          instructorNotes: ex.instructorNotes,
        })),
    }))
    .filter((division) => division.exercises.length > 0);

  if (divisions.length === 0) {
    throw new Error('Nenhum exercício com correspondência no catálogo para salvar.');
  }

  return {
    id: `plan_import_${Date.now()}`,
    name: parsed.name.trim() || 'Ficha importada',
    version: 1,
    isActive: options.isActive,
    startDate: nowIso.split('T')[0],
    notes: `Importado de ${options.sourceFileName}. Revise as cargas na primeira execução.`,
    divisions,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

/** JSON próprio da ficha, para exportar e importar de volta depois. */
export function exportWorkoutPlanJson(plan: WorkoutPlanItem): string {
  const payload: ExportedWorkoutPlanJson = {
    app: 'treino-certo',
    kind: 'workout-plan',
    version: 1,
    exportedAt: new Date().toISOString(),
    plan,
  };
  return JSON.stringify(payload, null, 2);
}
