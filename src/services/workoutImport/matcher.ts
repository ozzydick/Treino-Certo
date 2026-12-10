/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Casamento de nomes de exercícios com o catálogo.
 *
 * Estratégia (em ordem):
 * 1. Aliases explícitos para os nomes que o instrutor usa nas fichas e para
 *    variações comuns (ex.: "Pec Deck / Voador", "Cadeira Adutora",
 *    "Tríceps Pulley", "Leg Press"). Determinístico, sem adivinhação.
 * 2. Similaridade por tokens: normaliza acentos/caixa, remove palavras
 *    irrelevantes ("com", "na", "de"...), singulariza e aplica sinônimos
 *    ("pulley" → "polia"), com crédito parcial para tokens com erro de
 *    digitação/OCR (distância de Levenshtein pequena).
 * 3. Penaliza candidatos com muitos tokens extras, para preferir a variação
 *    base ("Leg press 45°") em vez de variações mais específicas.
 *
 * O casamento automático só é aceito acima do limiar; abaixo dele o exercício
 * fica como "ambíguo" (com candidatos) ou "não reconhecido", para correção
 * manual na prévia — nunca inventamos um exercício silenciosamente.
 */

import type { ExerciseItem } from '../../types';
import type { MatchCandidate } from './types';

export const MATCH_AUTO_ACCEPT_SCORE = 0.62;
export const MATCH_CANDIDATE_MIN_SCORE = 0.4;

const STOPWORDS = new Set([
  'de',
  'do',
  'da',
  'dos',
  'das',
  'em',
  'no',
  'na',
  'nos',
  'nas',
  'com',
  'por',
  'para',
  'e',
  'o',
  'a',
  'os',
  'as',
  'um',
  'uma',
  'ao',
  'aos',
  'ou',
  'no',
  'se',
]);

/** Sinônimos aplicados após normalização (token → token canônico). */
const SYNONYMS: Record<string, string> = {
  pulley: 'polia',
  peck: 'pec',
  voador: 'voador',
  crossover: 'crossover',
  smith: 'smith',
};

/**
 * Aliases explícitos: nome normalizado (como aparece na ficha) → id do catálogo.
 * Cobrem as fichas A/B do instrutor do usuário e variações frequentes.
 */
const EXPLICIT_ALIASES: Record<string, string> = {
  'pec deck voador': 'ex_peito_crucifixo_peck_deck',
  'pec deck': 'ex_peito_crucifixo_peck_deck',
  voador: 'ex_peito_crucifixo_peck_deck',
  'cadeira adutora': 'ex_adutores_abdutores_aducao_cadeira_adutora',
  'cadeira abdutora': 'ex_adutores_abdutores_abducao_unilateral_cadeira_abdutora',
  'panturrilha sentado': 'ex_panturrilhas_sentado_maquina',
  'panturrilha sentada': 'ex_panturrilhas_sentado_maquina',
  'triceps pulley barra v': 'ex_triceps_pulley_barra',
  'triceps pulley': 'ex_triceps_pulley_barra',
  'leg press': 'ex_quadriceps_leg_press_45',
  'leg press 45': 'ex_quadriceps_leg_press_45',
  'remada sentada polia baixa triangulo': 'ex_costas_remada_baixa_triangulo',
  'remada sentada polia baixa': 'ex_costas_remada_baixa_triangulo',
  'puxada alta pegada fechada': 'ex_costas_puxada_alta_pegada_fechada',
  'abdominal na maquina': 'ex_abdomen_abdominal_maquina',
  'supino reto articulado maquina': 'ex_peito_supino_maquina',
  'elevacao lateral halteres': 'ex_ombros_elevacao_lateral_halteres',
  'cadeira extensora unilateral': 'ex_quadriceps_cadeira_extensora_unilateral',
  'agachamento sumo': 'ex_quadriceps_agachamento_sumo_halter',
  'rosca martelo halteres alternada': 'ex_biceps_rosca_martelo_halteres',
  'rosca martelo': 'ex_biceps_rosca_martelo_halteres',
};

/** Minúsculas, sem acentos, sem pontuação, espaços enxutos. */
export function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Singulariza de forma simples e consistente nos dois lados da comparação. */
function stemToken(token: string): string {
  if (token.length > 4 && token.endsWith('es')) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith('s')) return token.slice(0, -1);
  return token;
}

export function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(' ')
    .filter((token) => token.length > 0 && !STOPWORDS.has(token))
    .map((token) => SYNONYMS[token] || token)
    .map(stemToken)
    .filter((token, index, list) => list.indexOf(token) === index);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diagonal + cost);
      diagonal = temp;
    }
  }
  return prev[b.length];
}

function fuzzyTokenMatch(queryToken: string, candidateToken: string): boolean {
  if (queryToken === candidateToken) return true;
  const maxDistance = queryToken.length >= 6 || candidateToken.length >= 6 ? 2 : 1;
  return levenshtein(queryToken, candidateToken) <= maxDistance;
}

export interface ScoredExercise {
  exercise: ExerciseItem;
  score: number;
}

export function scoreExerciseName(queryName: string, candidateName: string): number {
  const queryTokens = tokenize(queryName);
  const candidateTokens = tokenize(candidateName);
  if (queryTokens.length === 0 || candidateTokens.length === 0) return 0;

  const normalizedQuery = normalizeText(queryName);
  const normalizedCandidate = normalizeText(candidateName);
  if (normalizedQuery === normalizedCandidate) return 1;

  let exact = 0;
  let fuzzy = 0;
  for (const queryToken of queryTokens) {
    if (candidateTokens.includes(queryToken)) {
      exact++;
    } else if (candidateTokens.some((ct) => fuzzyTokenMatch(queryToken, ct))) {
      fuzzy++;
    }
  }
  const coverage = (exact + 0.7 * fuzzy) / queryTokens.length;
  const extraTokens = candidateTokens.filter(
    (ct) => !queryTokens.includes(ct) && !queryTokens.some((qt) => fuzzyTokenMatch(qt, ct))
  ).length;
  let score = coverage - Math.min(extraTokens, 6) * 0.04;
  if (normalizedCandidate.includes(normalizedQuery) || normalizedQuery.includes(normalizedCandidate)) {
    score += 0.05;
  }
  return Math.max(0, Math.min(1, score));
}

export interface MatchResult {
  best: MatchCandidate | null;
  candidates: MatchCandidate[];
  /** 'alias' | 'auto' | 'ambiguous' | 'unmatched' */
  resolution: 'alias' | 'auto' | 'ambiguous' | 'unmatched';
}

/**
 * Casa um nome de exercício (como veio do arquivo) com o catálogo.
 * Retorna o melhor candidato e até 3 alternativas, com scores.
 */
export function matchExerciseName(
  rawName: string,
  catalog: readonly ExerciseItem[]
): MatchResult {
  const normalized = normalizeText(rawName);

  const aliasId = EXPLICIT_ALIASES[normalized];
  if (aliasId) {
    const aliased = catalog.find((ex) => ex.id === aliasId);
    if (aliased) {
      const candidates = rankCandidates(rawName, catalog, aliased.id);
      return { best: candidates[0] || null, candidates, resolution: 'alias' };
    }
  }

  const scored: ScoredExercise[] = catalog
    .map((exercise) => ({ exercise, score: scoreExerciseName(rawName, exercise.name) }))
    .filter((entry) => entry.score >= MATCH_CANDIDATE_MIN_SCORE)
    .sort((a, b) => b.score - a.score || a.exercise.name.length - b.exercise.name.length);

  const candidates: MatchCandidate[] = scored.slice(0, 3).map((entry) => ({
    exerciseId: entry.exercise.id,
    exerciseName: entry.exercise.name,
    score: Math.round(entry.score * 100) / 100,
  }));

  const best = candidates[0] || null;
  if (!best || best.score < MATCH_AUTO_ACCEPT_SCORE) {
    return { best, candidates, resolution: best ? 'ambiguous' : 'unmatched' };
  }
  // Nome exato (normalizado) sempre vence, mesmo com variação mais longa
  // empatada ("Cadeira Extensora" vs "Cadeira Extensora Unilateral").
  const exactEntry = scored.find(
    (entry) => normalizeText(entry.exercise.name) === normalizeText(rawName)
  );
  if (exactEntry) {
    return { best: candidates.find((c) => c.exerciseId === exactEntry.exercise.id) || best, candidates, resolution: 'auto' };
  }
  // Ambíguo quando o segundo candidato empata tecnicamente com o primeiro.
  const second = candidates[1];
  if (second && best.score - second.score < 0.05) {
    return { best, candidates, resolution: 'ambiguous' };
  }
  return { best, candidates, resolution: 'auto' };
}

function rankCandidates(
  rawName: string,
  catalog: readonly ExerciseItem[],
  preferredId: string
): MatchCandidate[] {
  const scored: ScoredExercise[] = catalog
    .map((exercise) => ({ exercise, score: scoreExerciseName(rawName, exercise.name) }))
    .filter((entry) => entry.score >= MATCH_CANDIDATE_MIN_SCORE)
    .sort((a, b) => b.score - a.score || a.exercise.name.length - b.exercise.name.length);
  const preferred = catalog.find((ex) => ex.id === preferredId);
  const list: MatchCandidate[] = [];
  if (preferred) {
    list.push({ exerciseId: preferred.id, exerciseName: preferred.name, score: 1 });
  }
  for (const entry of scored) {
    if (entry.exercise.id === preferredId) continue;
    if (list.length >= 3) break;
    list.push({
      exerciseId: entry.exercise.id,
      exerciseName: entry.exercise.name,
      score: Math.round(entry.score * 100) / 100,
    });
  }
  return list;
}
