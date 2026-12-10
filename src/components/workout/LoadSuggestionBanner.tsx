/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * CP15 — Faixa de sugestão de progressão de carga na execução do treino.
 *
 * Sugestão calculada a partir da última sessão concluída do exercício
 * (ver src/utils/loadProgression.ts). "Aplicar" preenche a carga (ou as
 * repetições, no peso corporal) das séries ainda não concluídas; as séries
 * já concluídas não são alteradas. "Manter" dispensa a sugestão.
 */

import React from 'react';
import { TrendingUp, Check } from 'lucide-react';
import type { LoadSuggestion } from '../../utils/loadProgression';

interface LoadSuggestionBannerProps {
  suggestion: LoadSuggestion;
  onApply: () => void;
  onDismiss: () => void;
  isApplying?: boolean;
}

export const LoadSuggestionBanner: React.FC<LoadSuggestionBannerProps> = ({
  suggestion,
  onApply,
  onDismiss,
  isApplying = false,
}) => {
  const highlight =
    suggestion.kind === 'increase'
      ? `${suggestion.suggestedWeightKg?.toLocaleString('pt-BR')} kg`
      : suggestion.kind === 'reps'
        ? `${suggestion.suggestedReps} reps`
        : suggestion.kind === 'decrease'
          ? `${suggestion.suggestedWeightKg?.toLocaleString('pt-BR')} kg`
          : `${suggestion.suggestedWeightKg?.toLocaleString('pt-BR')} kg`;

  const label =
    suggestion.kind === 'increase'
      ? 'Progressão de carga — tente mais'
      : suggestion.kind === 'reps'
        ? 'Progressão — tente mais repetições'
        : suggestion.kind === 'decrease'
          ? 'Progressão de carga — reduza um pouco'
          : 'Progressão de carga — mantenha';

  return (
    <div className="p-3 sm:p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
      <div className="flex items-start gap-2">
        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-emerald-400">
            {label}: <span className="text-white text-sm">{highlight}</span>
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">{suggestion.reason}</p>
          <p className="text-[10px] text-slate-500 mt-1">
            Sugestão automática a partir do seu último treino. Você pode ignorar e usar outra carga.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 pl-9">
        <button
          type="button"
          onClick={onApply}
          disabled={isApplying}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition disabled:opacity-50"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{isApplying ? 'Aplicando…' : 'Aplicar nas séries'}</span>
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition"
        >
          Manter como está
        </button>
      </div>
    </div>
  );
};
