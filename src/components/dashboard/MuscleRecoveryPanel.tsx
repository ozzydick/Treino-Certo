/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ChevronDown } from 'lucide-react';
import { useWorkout } from '../../context/WorkoutContext';
import { useCustomExercises } from '../../context/CustomExercisesContext';
import {
  MuscleRecoveryStatus,
  MUSCLE_RECOVERY_STATUS_LABELS,
  calculateMuscleRecovery,
  formatLastTrainedAt,
  sortMuscleRecoveryByLeastRecovered,
} from '../../utils/todayWorkout';

const STATUS_DOT: Record<MuscleRecoveryStatus, string> = {
  today: 'bg-red-400',
  recovering: 'bg-amber-400',
  recovered: 'bg-emerald-400',
  never: 'bg-slate-500',
};

const STATUS_BADGE: Record<MuscleRecoveryStatus, string> = {
  today: 'bg-red-500/10 text-red-400 border-red-500/20',
  recovering: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  recovered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  never: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
};

const COLLAPSED_COUNT = 6;

/**
 * CP14 — Painel de recuperação muscular na tela inicial.
 * Ordenado do menos recuperado para o mais recuperado, com o último treino
 * de cada grupo e o tempo restante estimado para recuperar.
 */
export const MuscleRecoveryPanel: React.FC = () => {
  const { sessionsHistory } = useWorkout();
  const { getExerciseById, ensureCatalogLoaded } = useCustomExercises();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    void ensureCatalogLoaded().catch(() => {});
  }, [ensureCatalogLoaded]);

  const sorted = useMemo(
    () =>
      sortMuscleRecoveryByLeastRecovered(
        calculateMuscleRecovery(sessionsHistory, getExerciseById)
      ),
    [sessionsHistory, getExerciseById]
  );

  const recoveringCount = sorted.filter(
    (r) => r.status === 'today' || r.status === 'recovering'
  ).length;
  const visible = showAll ? sorted : sorted.slice(0, COLLAPSED_COUNT);

  return (
    <section
      aria-label="Recuperação muscular"
      className="p-4 sm:p-5 rounded-3xl bg-surface-card border border-white/10 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-black text-white flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary-app" />
          <span>Recuperação muscular</span>
        </h2>
        <span className="text-[11px] text-slate-400">
          {recoveringCount === 0
            ? 'Nenhum grupo em recuperação'
            : `${recoveringCount} em recuperação`}
        </span>
      </div>

      <ul className="space-y-1.5">
        {visible.map((r) => (
          <li
            key={r.muscleGroup}
            className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-elevated border border-white/5 text-xs min-w-0"
          >
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${STATUS_DOT[r.status]}`}
              aria-hidden="true"
            />
            <span className="font-bold text-white truncate">{r.label}</span>
            <span className="text-slate-400 truncate ml-auto">
              {r.status === 'never'
                ? 'nunca treinado'
                : r.status === 'today'
                  ? 'treinado hoje'
                  : `${formatLastTrainedAt(r.lastTrainedAtMs)}${
                      r.status === 'recovering'
                        ? ` · recupera em ~${Math.ceil(r.hoursUntilRecovered)}h`
                        : ''
                    }`}
            </span>
            {/* CP17 — sem selo para "nunca treinado" e "treinado hoje": o
                texto ao lado já diz exatamente isso; o selo só aparece
                quando acrescenta informação (em recuperação / recuperado). */}
            {r.status !== 'never' && r.status !== 'today' && (
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${STATUS_BADGE[r.status]}`}
              >
                {MUSCLE_RECOVERY_STATUS_LABELS[r.status]}
              </span>
            )}
          </li>
        ))}
      </ul>

      {sorted.length > COLLAPSED_COUNT && (
        <button
          onClick={() => setShowAll((v) => !v)}
          className="w-full py-2 rounded-xl bg-surface-elevated border border-white/10 hover:border-primary-app text-xs font-semibold text-slate-300 transition flex items-center justify-center gap-1.5"
        >
          <span>
            {showAll
              ? 'Ver menos grupos'
              : `Ver todos os ${sorted.length} grupos`}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${showAll ? 'rotate-180' : ''}`}
          />
        </button>
      )}

      <p className="text-[11px] text-slate-500 leading-relaxed">
        Limiares: grupos grandes (peito, costas, quadríceps, posterior e glúteos) 72h;
        demais grupos 48h. Guia de regularidade — não é prescrição médica.
      </p>
    </section>
  );
};
