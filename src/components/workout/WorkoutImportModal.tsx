/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP12 — Modal de importação de ficha de treino.
 *
 * Fluxo: escolher arquivo (PDF, imagem, CSV, TXT ou JSON) → processamento
 * 100% no aparelho (PDF com texto, ou OCR quando escaneado/foto) → prévia
 * editável para revisão/correção → salvar como nova ficha via savePlan.
 *
 * Nada é salvo antes da confirmação na prévia. Exercícios não reconhecidos
 * precisam ser escolhidos manualmente no catálogo ou descartados.
 */

import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  FileUp,
  Image as ImageIcon,
  Plus,
  ScanText,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useCustomExercises } from '../../context/CustomExercisesContext';
import { useWorkout } from '../../context/WorkoutContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import type { ExerciseItem, WorkoutPlanItem } from '../../types';
import { ExerciseSelectorModal } from './ExerciseSelectorModal';
import {
  buildWorkoutPlanItem,
  humanizeImportError,
  importWorkoutFileFromBytes,
  readFileBytes,
} from '../../services/workoutImport';
import type {
  ParsedDivision,
  ParsedExercise,
  ParsedWorkoutPlan,
} from '../../services/workoutImport';

interface WorkoutImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImported?: (plan: WorkoutPlanItem) => void;
}

type Step = 'pick' | 'processing' | 'preview' | 'done';

interface SelectorTarget {
  divisionId: string;
  rowId: string | null;
}

const SOURCE_LABELS: Record<string, string> = {
  'pdf-texto': 'PDF com texto',
  'pdf-ocr': 'PDF escaneado (OCR)',
  'imagem-ocr': 'Imagem (OCR)',
  csv: 'CSV',
  txt: 'Texto (TXT)',
  json: 'JSON',
};

function makeRowId(): string {
  return `row_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

export function WorkoutImportModal({ isOpen, onClose, onImported }: WorkoutImportModalProps) {
  const { savePlan, workoutPlans } = useWorkout();
  const { ensureCatalogLoaded, allExercises } = useCustomExercises();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>('pick');
  const [progress, setProgress] = useState({ stage: '', percent: 0 });
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedWorkoutPlan | null>(null);
  const [planName, setPlanName] = useState('');
  const [divisions, setDivisions] = useState<ParsedDivision[]>([]);
  const [activatePlan, setActivatePlan] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectorTarget, setSelectorTarget] = useState<SelectorTarget | null>(null);
  const [savedPlanName, setSavedPlanName] = useState('');
  const trapRef = useFocusTrap<HTMLDivElement>(() => handleClose(), isOpen);

  if (!isOpen) return null;

  const resetState = () => {
    setStep('pick');
    setProgress({ stage: '', percent: 0 });
    setError(null);
    setParsed(null);
    setPlanName('');
    setDivisions([]);
    setActivatePlan(false);
    setIsSaving(false);
    setSelectorTarget(null);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setError(null);
    setStep('processing');
    setProgress({ stage: 'Lendo arquivo…', percent: 5 });
    try {
      // Lê o arquivo UMA ÚNICA VEZ, imediatamente ao selecionar, antes de
      // qualquer outro await (catálogo, pdfjs, OCR). No Android a referência
      // ao arquivo — principalmente vindo de Drive/nuvem/WhatsApp — pode
      // expirar enquanto se espera, e o navegador lança NotReadableError.
      // Todo o resto do fluxo trabalha só com esses bytes em memória.
      const bytes = await readFileBytes(file);
      const catalog = await ensureCatalogLoaded();
      const result = await importWorkoutFileFromBytes(bytes, file, catalog, setProgress);
      if (result.divisions.every((d) => d.exercises.length === 0)) {
        throw new Error(
          'Não foi possível identificar nenhum exercício neste arquivo. Confira se o arquivo é a ficha (PDF, imagem, CSV, TXT ou JSON) e tente novamente.'
        );
      }
      setParsed(result);
      setPlanName(result.name);
      setDivisions(result.divisions);
      setActivatePlan(workoutPlans.length === 0);
      setStep('preview');
    } catch (e) {
      console.error('Falha ao importar ficha:', e);
      // Erro de leitura vira mensagem em português, com o que fazer; o
      // modal volta para a escolha de arquivo para tentar de novo.
      setError(humanizeImportError(e));
      setStep('pick');
    }
  };

  const updateRow = (
    divisionId: string,
    rowId: string,
    patch: Partial<ParsedExercise>
  ) => {
    setDivisions((prev) =>
      prev.map((division) =>
        division.id !== divisionId
          ? division
          : {
              ...division,
              exercises: division.exercises.map((row) =>
                row.rowId === rowId ? { ...row, ...patch } : row
              ),
            }
      )
    );
  };

  const removeRow = (divisionId: string, rowId: string) => {
    setDivisions((prev) =>
      prev.map((division) =>
        division.id !== divisionId
          ? division
          : { ...division, exercises: division.exercises.filter((row) => row.rowId !== rowId) }
      )
    );
  };

  const handleSelectExercise = (exercise: ExerciseItem) => {
    if (!selectorTarget) return;
    const { divisionId, rowId } = selectorTarget;
    if (rowId) {
      updateRow(divisionId, rowId, {
        matchedExerciseId: exercise.id,
        matchScore: 1,
        matchCandidates: [],
        status: 'matched',
        name: exercise.name,
      });
    } else {
      setDivisions((prev) =>
        prev.map((division) =>
          division.id !== divisionId
            ? division
            : {
                ...division,
                exercises: [
                  ...division.exercises,
                  {
                    rowId: makeRowId(),
                    rawName: exercise.name,
                    name: exercise.name,
                    prescribedSets: 3,
                    prescribedReps: '10-12',
                    prescribedWeightKg: undefined,
                    restIntervalSeconds: 60,
                    matchedExerciseId: exercise.id,
                    matchScore: 1,
                    matchCandidates: [],
                    status: 'matched' as const,
                  },
                ],
              }
        )
      );
    }
    setSelectorTarget(null);
  };

  const unresolvedCount = divisions
    .flatMap((d) => d.exercises)
    .filter((row) => !row.matchedExerciseId).length;
  const totalRows = divisions.flatMap((d) => d.exercises).length;

  const handleSave = async () => {
    if (!parsed) return;
    if (unresolvedCount > 0) {
      setError(
        `Ainda há ${unresolvedCount} ${unresolvedCount === 1 ? 'exercício sem correspondência' : 'exercícios sem correspondência'} no catálogo. Escolha o exercício ou descarte a linha antes de salvar.`
      );
      return;
    }
    if (totalRows === 0) {
      setError('A ficha ficou sem exercícios. Importe novamente ou adicione exercícios.');
      return;
    }
    setIsSaving(true);
    setError(null);
    try {
      const plan = buildWorkoutPlanItem(
        { ...parsed, name: planName, divisions },
        { isActive: activatePlan, sourceFileName: parsed.sourceFileName }
      );
      await savePlan(plan);
      setSavedPlanName(plan.name);
      setStep('done');
      onImported?.(plan);
    } catch (e) {
      console.error('Falha ao salvar ficha importada:', e);
      setError(e instanceof Error ? e.message : 'Falha ao salvar a ficha.');
    } finally {
      setIsSaving(false);
    }
  };

  const catalogName = (row: ParsedExercise): string => {
    if (!row.matchedExerciseId) return '';
    return allExercises.find((ex) => ex.id === row.matchedExerciseId)?.name || '';
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
        <div ref={trapRef} className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary-soft text-primary-app border border-primary-soft">
                <FileUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Importar Ficha de Treino</h2>
                <p className="text-xs text-slate-400">
                  PDF, foto, CSV, TXT ou JSON — tudo lido no seu aparelho, sem enviar nada.
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-5 space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Etapa 1: escolher arquivo */}
            {step === 'pick' && (
              <div className="space-y-4">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".pdf,.jpg,.jpeg,.png,.webp,.csv,.txt,.json"
                  onChange={handleFileSelected}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex flex-col items-center justify-center gap-2 py-8 px-4 rounded-2xl border-2 border-dashed border-slate-700 hover:border-primary-strong bg-slate-800/50 hover:bg-slate-800 transition"
                >
                  <Upload className="w-8 h-8 text-primary-app" />
                  <span className="text-sm font-bold text-white">Escolher arquivo da ficha</span>
                  <span className="text-xs text-slate-400">
                    PDF, JPG, PNG, WEBP, CSV, TXT ou JSON
                  </span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-800 flex gap-2.5">
                    <FileText className="w-4 h-4 text-primary-app shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-white">PDF com texto, CSV, TXT e JSON</strong>
                      <br />
                      Leitura rápida e confiável, 100% offline.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-800 flex gap-2.5">
                    <ScanText className="w-4 h-4 text-primary-app shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-white">PDF escaneado ou foto</strong>
                      <br />
                      Lido por OCR em português. Pode errar nomes — confira na prévia.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-800 flex gap-2.5">
                    <ImageIcon className="w-4 h-4 text-primary-app shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-white">Foto da ficha</strong>
                      <br />
                      Tire uma foto nítida da ficha impressa, com boa luz e sem cortes.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-800 flex gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-white">Prévia antes de salvar</strong>
                      <br />
                      Você revisa e corrige tudo. Nada entra na ficha sem sua confirmação.
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Primeira importação por OCR precisa de internet para baixar o modelo de
                  português (~12 MB); depois fica em cache no aparelho. O arquivo nunca sai do
                  seu celular. Dica: se o arquivo estiver no Drive, na nuvem ou no WhatsApp,
                  salve-o primeiro na pasta Downloads do aparelho — arquivos da nuvem podem
                  expirar durante a leitura.
                </p>
              </div>
            )}

            {/* Etapa 2: processando */}
            {step === 'processing' && (
              <div className="py-10 space-y-4 text-center">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-primary-soft border border-primary-soft flex items-center justify-center">
                  <ScanText className="w-6 h-6 text-primary-app animate-pulse" />
                </div>
                <p className="text-sm font-semibold text-white">{progress.stage || 'Lendo arquivo…'}</p>
                <div className="max-w-xs mx-auto h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-primary-app transition-all duration-300"
                    style={{ width: `${Math.max(5, Math.min(100, progress.percent))}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">Isso pode levar alguns segundos no OCR.</p>
              </div>
            )}

            {/* Etapa 3: prévia editável */}
            {step === 'preview' && parsed && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    Origem: {SOURCE_LABELS[parsed.source] || parsed.source}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 truncate max-w-[220px]">
                    {parsed.sourceFileName}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {totalRows - unresolvedCount} de {totalRows} reconhecidos
                  </span>
                  {unresolvedCount > 0 && (
                    <span className="px-2 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {unresolvedCount} para revisar
                    </span>
                  )}
                </div>

                {parsed.warnings.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 space-y-1">
                    {parsed.warnings.map((warning, index) => (
                      <p key={index}>• {warning}</p>
                    ))}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nome da ficha
                  </label>
                  <input
                    type="text"
                    value={planName}
                    onChange={(e) => setPlanName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-primary-strong"
                  />
                </div>

                {divisions.map((division) => (
                  <div key={division.id} className="rounded-2xl border border-slate-800 overflow-hidden">
                    <div className="px-4 py-3 bg-slate-800/70 flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={division.name}
                        onChange={(e) =>
                          setDivisions((prev) =>
                            prev.map((d) => (d.id === division.id ? { ...d, name: e.target.value } : d))
                          )
                        }
                        className="bg-transparent text-sm font-bold text-white focus:outline-none focus:underline w-40"
                        aria-label="Nome da divisão"
                      />
                      <span className="text-[11px] text-slate-400">
                        {division.exercises.length} {division.exercises.length === 1 ? 'exercício' : 'exercícios'}
                      </span>
                    </div>

                    <div className="divide-y divide-slate-800">
                      {division.exercises.map((row) => (
                        <div key={row.rowId} className="p-3 sm:p-4 space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <input
                                type="text"
                                value={row.name}
                                onChange={(e) => updateRow(division.id, row.rowId, { name: e.target.value })}
                                className="w-full bg-transparent text-sm font-semibold text-white focus:outline-none focus:underline"
                                aria-label="Nome do exercício no arquivo"
                              />
                              {row.status === 'matched' && row.matchedExerciseId && (
                                <p className="text-xs text-emerald-400 flex items-center gap-1 mt-0.5">
                                  <Check className="w-3.5 h-3.5" />
                                  {catalogName(row)}
                                  {row.matchScore !== undefined && row.matchScore < 1 && (
                                    <span className="text-slate-400">
                                      ({Math.round(row.matchScore * 100)}%)
                                    </span>
                                  )}
                                </p>
                              )}
                              {row.status === 'ambiguous' && (
                                <p className="text-xs text-amber-400 mt-0.5">
                                  Semelhante a mais de um exercício — escolha abaixo.
                                </p>
                              )}
                              {row.status === 'unmatched' && (
                                <p className="text-xs text-red-400 mt-0.5">
                                  Não reconhecido — escolha o exercício no catálogo ou descarte a linha.
                                </p>
                              )}
                            </div>
                            <button
                              onClick={() => removeRow(division.id, row.rowId)}
                              className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 shrink-0"
                              title="Descartar exercício"
                              aria-label={`Descartar ${row.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {(row.status === 'ambiguous' || row.status === 'unmatched') && (
                            <div className="flex flex-col sm:flex-row gap-2">
                              {row.matchCandidates.length > 0 && (
                                <div className="relative flex-1">
                                  <select
                                    value={row.matchedExerciseId || ''}
                                    onChange={(e) => {
                                      const candidate = row.matchCandidates.find(
                                        (c) => c.exerciseId === e.target.value
                                      );
                                      if (candidate) {
                                        updateRow(division.id, row.rowId, {
                                          matchedExerciseId: candidate.exerciseId,
                                          matchScore: candidate.score,
                                          status: 'matched',
                                          name: candidate.exerciseName,
                                        });
                                      }
                                    }}
                                    className="w-full appearance-none px-3 py-2 pr-8 rounded-xl bg-slate-800 border border-amber-500/40 text-white text-xs focus:outline-none"
                                    aria-label="Escolher entre os candidatos"
                                  >
                                    <option value="">Escolher entre os parecidos…</option>
                                    {row.matchCandidates.map((candidate) => (
                                      <option key={candidate.exerciseId} value={candidate.exerciseId}>
                                        {candidate.exerciseName} ({Math.round(candidate.score * 100)}%)
                                      </option>
                                    ))}
                                  </select>
                                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                              )}
                              <button
                                onClick={() => setSelectorTarget({ divisionId: division.id, rowId: row.rowId })}
                                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold"
                              >
                                Buscar no catálogo
                              </button>
                            </div>
                          )}
                          {row.status === 'matched' && (
                            <button
                              onClick={() => setSelectorTarget({ divisionId: division.id, rowId: row.rowId })}
                              className="text-[11px] text-slate-400 hover:text-white underline underline-offset-2"
                            >
                              Trocar exercício
                            </button>
                          )}

                          <div className="grid grid-cols-4 gap-2">
                            <label className="block">
                              <span className="text-[10px] font-semibold text-slate-400 uppercase">Séries</span>
                              <input
                                type="number"
                                min={1}
                                max={10}
                                value={row.prescribedSets}
                                onChange={(e) =>
                                  updateRow(division.id, row.rowId, {
                                    prescribedSets: Math.max(1, parseInt(e.target.value, 10) || 1),
                                  })
                                }
                                className="mt-0.5 w-full px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-primary-strong"
                              />
                            </label>
                            <label className="block">
                              <span className="text-[10px] font-semibold text-slate-400 uppercase">Reps</span>
                              <input
                                type="text"
                                value={row.prescribedReps}
                                onChange={(e) => updateRow(division.id, row.rowId, { prescribedReps: e.target.value })}
                                className="mt-0.5 w-full px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-primary-strong"
                              />
                            </label>
                            <label className="block">
                              <span className="text-[10px] font-semibold text-slate-400 uppercase">Carga (kg)</span>
                              <input
                                type="number"
                                min={0}
                                step={0.5}
                                value={row.prescribedWeightKg ?? ''}
                                placeholder="—"
                                onChange={(e) =>
                                  updateRow(division.id, row.rowId, {
                                    prescribedWeightKg: e.target.value === '' ? undefined : parseFloat(e.target.value),
                                  })
                                }
                                className="mt-0.5 w-full px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-primary-strong"
                              />
                            </label>
                            <label className="block">
                              <span className="text-[10px] font-semibold text-slate-400 uppercase">Desc. (s)</span>
                              <input
                                type="number"
                                min={0}
                                step={5}
                                value={row.restIntervalSeconds}
                                onChange={(e) =>
                                  updateRow(division.id, row.rowId, {
                                    restIntervalSeconds: Math.max(0, parseInt(e.target.value, 10) || 0),
                                  })
                                }
                                className="mt-0.5 w-full px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-primary-strong"
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="px-4 py-2.5 bg-slate-800/40 border-t border-slate-800">
                      <button
                        onClick={() => setSelectorTarget({ divisionId: division.id, rowId: null })}
                        className="flex items-center gap-1.5 text-xs font-semibold text-primary-app hover:text-primary-light"
                      >
                        <Plus className="w-3.5 h-3.5" /> Adicionar exercício
                      </button>
                    </div>
                  </div>
                ))}

                {workoutPlans.length > 0 && (
                  <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/60 border border-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activatePlan}
                      onChange={(e) => setActivatePlan(e.target.checked)}
                      className="mt-0.5 accent-primary"
                    />
                    <span className="text-xs text-slate-300 leading-relaxed">
                      Definir esta ficha como <strong className="text-white">ficha ativa</strong>.
                      A ficha atual continua salva e pode ser reativada depois.
                    </span>
                  </label>
                )}
                {workoutPlans.length === 0 && (
                  <p className="text-xs text-slate-400">
                    Como você ainda não tem nenhuma ficha, esta será ativada automaticamente.
                  </p>
                )}
              </div>
            )}

            {/* Etapa 4: concluído */}
            {step === 'done' && (
              <div className="py-8 space-y-3 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-base font-bold text-white">Ficha importada com sucesso!</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                  “{savedPlanName}” já está na sua lista de fichas. Você pode executá-la na
                  aba Ficha e ajustar as cargas na primeira execução.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-2">
            {step === 'preview' && (
              <>
                <button
                  onClick={handleClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving || totalRows === 0}
                  className="px-5 py-2 rounded-xl bg-primary-app hover:bg-primary-dark text-on-primary text-xs font-bold shadow-lg glow-primary-app transition disabled:opacity-50"
                >
                  {isSaving ? 'Salvando…' : 'Salvar ficha'}
                </button>
              </>
            )}
            {(step === 'pick' || step === 'done') && (
              <button
                onClick={handleClose}
                className="px-5 py-2 rounded-xl bg-primary-app hover:bg-primary-dark text-on-primary text-xs font-bold shadow-lg glow-primary-app transition"
              >
                {step === 'done' ? 'Concluir' : 'Fechar'}
              </button>
            )}
          </div>
        </div>
      </div>

      <ExerciseSelectorModal
        isOpen={selectorTarget !== null}
        onClose={() => setSelectorTarget(null)}
        onSelectExercise={handleSelectExercise}
      />
    </>
  );
}
