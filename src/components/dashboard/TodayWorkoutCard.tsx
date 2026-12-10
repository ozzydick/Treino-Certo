/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck,
  Check,
  ClipboardList,
  Moon,
  Play,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useUser } from '../../context/UserContext';
import { useWorkout } from '../../context/WorkoutContext';
import { useCustomExercises } from '../../context/CustomExercisesContext';
import { NavigationTab } from '../../types';
import {
  AUTO_EXECUTING_KEY,
  calculateMuscleRecovery,
  getRecoveringMusclesForDivision,
  suggestTodayWorkout,
} from '../../utils/todayWorkout';
import { RecoveryConfirmModal } from '../workout/RecoveryConfirmModal';

interface Props {
  onNavigate: (tab: NavigationTab) => void;
}

/**
 * CP14 — Cartão "Treino de hoje" na tela inicial.
 * Sugere a próxima divisão da rotação da ficha ativa, respeita dias
 * preferidos e meta semanal, e avisa quando os músculos da divisão ainda
 * estão em recuperação (com confirmação antes de iniciar).
 */
export const TodayWorkoutCard: React.FC<Props> = ({ onNavigate }) => {
  const { themeConfig } = useTheme();
  const { preferences } = useUser();
  const { activePlan, activeSession, sessionsHistory, startSession } = useWorkout();
  const { getExerciseById, ensureCatalogLoaded } = useCustomExercises();

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    void ensureCatalogLoaded().catch(() => {});
  }, [ensureCatalogLoaded]);

  const suggestion = useMemo(
    () =>
      suggestTodayWorkout({
        plan: activePlan,
        sessions: sessionsHistory,
        goalConfig: preferences.goalConfig,
        defaultWeeklyTarget: 3,
      }),
    [activePlan, sessionsHistory, preferences.goalConfig]
  );

  const recovery = useMemo(
    () => calculateMuscleRecovery(sessionsHistory, getExerciseById),
    [sessionsHistory, getExerciseById]
  );

  const division = suggestion.division;
  const recoveringForDivision = useMemo(
    () =>
      division
        ? getRecoveringMusclesForDivision(division, recovery, getExerciseById)
        : [],
    [division, recovery, getExerciseById]
  );

  const startDivision = async () => {
    if (!activePlan || !division || isStarting) return;
    setIsStarting(true);
    try {
      try {
        window.sessionStorage.setItem(AUTO_EXECUTING_KEY, '1');
      } catch {
        // Sem sessionStorage, a Ficha abre na lista e o banner permite retomar.
      }
      await startSession(activePlan.id, division.id);
      onNavigate('plan');
    } catch (e) {
      console.error('Falha ao iniciar treino do dia:', e);
    } finally {
      setIsStarting(false);
    }
  };

  const handleStartClick = () => {
    if (recoveringForDivision.length > 0) {
      setIsConfirmOpen(true);
      return;
    }
    void startDivision();
  };

  const resumeActiveSession = () => {
    try {
      window.sessionStorage.setItem(AUTO_EXECUTING_KEY, '1');
    } catch {
      // Sem sessionStorage, a Ficha abre na lista e o banner permite retomar.
    }
    onNavigate('plan');
  };

  const nextDateLabel = suggestion.nextTrainingDate
    ? new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' }).format(
        suggestion.nextTrainingDate
      )
    : null;

  // Treino em andamento tem prioridade sobre a sugestão do dia.
  if (activeSession && !activeSession.isCompleted) {
    return (
      <section
        aria-label="Treino em andamento"
        className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-primary-app/40 relative overflow-hidden"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary-surface border border-primary-app/30 flex items-center justify-center shrink-0">
            <Play className="w-5 h-5 text-primary-app fill-current" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
              Treino em andamento
            </span>
            <h2 className="text-lg font-black text-white tracking-tight truncate mt-0.5">
              {activeSession.divisionName}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeSession.exercisesCompleted} exercícios registrados. Continue de onde parou.
            </p>
          </div>
        </div>
        <button
          onClick={resumeActiveSession}
          className="mt-4 w-full py-3 px-5 rounded-2xl text-xs font-bold uppercase tracking-wider text-on-primary transition flex items-center justify-center gap-2"
          style={{ backgroundColor: themeConfig.primaryHex }}
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Retomar treino agora</span>
        </button>
      </section>
    );
  }

  return (
    <section
      aria-label="Treino de hoje"
      className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-white/10 relative overflow-hidden"
    >
      <div
        className="absolute -right-16 -top-16 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: themeConfig.primaryHex }}
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-surface-elevated border border-white/10 text-slate-300">
            Treino de hoje
          </span>
          <span className="text-xs text-slate-400">
            {suggestion.completedThisWeek}/{suggestion.targetWorkoutsPerWeek} na semana
          </span>
        </div>

        {suggestion.kind === 'no-plan' || !division ? (
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">
              Nenhuma ficha cadastrada ainda
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Cadastre a ficha do seu instrutor para receber a sugestão do treino do dia
              e acompanhar a recuperação muscular.
            </p>
            <button
              onClick={() => onNavigate('plan')}
              className="mt-4 w-full py-3 px-5 rounded-2xl bg-surface-elevated border border-white/10 hover:border-primary-app text-xs font-bold uppercase tracking-wider text-white transition flex items-center justify-center gap-2"
            >
              <ClipboardList className="w-4 h-4 text-primary-app" />
              <span>Cadastrar minha ficha</span>
            </button>
          </div>
        ) : suggestion.kind === 'rest' ? (
          <div>
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <Moon className="w-5 h-5 text-primary-app" />
              <span>Hoje é descanso</span>
            </h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {suggestion.restReason === 'goal-met'
                ? `Meta semanal atingida (${suggestion.completedThisWeek} de ${suggestion.targetWorkoutsPerWeek} treinos). Bom trabalho — descanse para recuperar.`
                : 'Hoje não é um dos seus dias preferidos de treino.'}
            </p>
            <div className="mt-3 p-3 rounded-xl bg-surface-elevated border border-white/5 text-xs">
              <span className="text-slate-400">Próximo treino: </span>
              <span className="font-bold text-white">
                {division.name} — {division.muscleFocus}
              </span>
              {nextDateLabel && (
                <span className="text-slate-400"> · {nextDateLabel}</span>
              )}
            </div>
            <button
              onClick={() => onNavigate('plan')}
              className="mt-4 w-full py-3 px-5 rounded-2xl bg-surface-elevated border border-white/10 hover:border-primary-app text-xs font-bold uppercase tracking-wider text-white transition"
            >
              Ver minha ficha
            </button>
          </div>
        ) : suggestion.kind === 'done-today' ? (
          <div>
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400" />
              <span>Treino de hoje concluído</span>
            </h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Parabéns! O próximo da rotação é o {division.name} ({division.muscleFocus}).
            </p>
            <button
              onClick={() => onNavigate('plan')}
              className="mt-4 w-full py-3 px-5 rounded-2xl bg-surface-elevated border border-white/10 hover:border-primary-app text-xs font-bold uppercase tracking-wider text-white transition flex items-center justify-center gap-2"
            >
              <CalendarCheck className="w-4 h-4 text-primary-app" />
              <span>Ver minha ficha</span>
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">
              {division.name} — {division.muscleFocus}
            </h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {division.exercises.length} exercícios prescritos pelo instrutor, na sequência
              da sua ficha ({activePlan?.name}).
            </p>

            {recoveringForDivision.length > 0 && (
              <div className="mt-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                <strong>Em recuperação:</strong>{' '}
                {recoveringForDivision
                  .map(
                    (r) =>
                      `${r.label} (${r.status === 'today' ? 'treinado hoje' : `recupera em ~${Math.ceil(r.hoursUntilRecovered)}h`})`
                  )
                  .join(', ')}
                . Você pode treinar mesmo assim — vamos confirmar antes de iniciar.
              </div>
            )}

            <button
              onClick={handleStartClick}
              disabled={isStarting}
              className="mt-4 w-full py-3 px-5 rounded-2xl text-xs font-bold uppercase tracking-wider text-on-primary transition flex items-center justify-center gap-2 disabled:opacity-50"
              style={{
                backgroundColor: themeConfig.primaryHex,
                boxShadow: `0 2px 10px rgba(${themeConfig.rgb}, 0.3)`,
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isStarting ? 'Iniciando...' : `Iniciar treino do dia — ${division.name}`}</span>
            </button>
          </div>
        )}
      </div>

      <RecoveryConfirmModal
        isOpen={isConfirmOpen}
        divisionName={division?.name ?? ''}
        recovering={recoveringForDivision}
        isConfirming={isStarting}
        onConfirm={() => {
          setIsConfirmOpen(false);
          void startDivision();
        }}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </section>
  );
};
