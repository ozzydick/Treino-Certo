/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ClipboardList,
  UserCheck,
  Building2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useUser } from '../../context/UserContext';
import { useWorkout } from '../../context/WorkoutContext';
import { useEquipments } from '../../context/EquipmentsContext';
import { NavigationTab } from '../../types';
import { GoalProgressCard } from '../goals/GoalProgressCard';
import { GoalSettingsModal } from '../goals/GoalSettingsModal';
import { WeeklySummaryCard } from '../summary/WeeklySummaryCard';
import { TodayWorkoutCard } from './TodayWorkoutCard';
import { MuscleRecoveryPanel } from './MuscleRecoveryPanel';

interface Props {
  onNavigate: (tab: NavigationTab) => void;
  onOpenThemeModal: () => void;
  onOpenEquipments?: () => void;
}

const GOAL_LABELS: Record<string, string> = {
  hipertrofia: 'Hipertrofia',
  emagrecimento: 'Emagrecimento',
  condicionamento: 'Condicionamento',
  forca: 'Força',
  saude: 'Saúde',
};

/**
 * Tela inicial simplificada (CP10 — Simplificação e Refinamento):
 * - Prioridade ao resumo do atleta, à situação do treino e às ações essenciais.
 * - Os atalhos de Equipamentos e de Biblioteca de Exercícios foram removidos daqui:
 *   ambos seguem acessíveis no menu (aba Exercícios e item Academia da barra inferior).
 * - Nenhuma funcionalidade foi removida: Ficha, Evolução, Perfil, temas e metas
 *   continuam nas suas abas e no cabeçalho.
 */
export const DashboardPreview: React.FC<Props> = ({ onNavigate, onOpenThemeModal, onOpenEquipments }) => {
  const { themeConfig } = useTheme();
  const { profile, isProfileConfigured } = useUser();
  const { activePlan, activeSession, sessionsHistory } = useWorkout();
  const { totalSelectedCount } = useEquipments();

  // CP18 — com ficha ativa e nenhum aparelho marcado, o app marcaria
  // "Equipamento ausente" em tudo sem explicar por quê. O aviso só aparece
  // nesse caso: sem ficha, ou com aparelhos já marcados, não há aviso.
  const showGymSetupWarning = Boolean(activePlan) && totalSelectedCount === 0;

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);

  const today = new Date();
  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(today);

  const displayDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  const currentHour = today.getHours();
  let greeting = 'Bom dia';
  if (currentHour >= 12 && currentHour < 18) {
    greeting = 'Boa tarde';
  } else if (currentHour >= 18 || currentHour < 5) {
    greeting = 'Boa noite';
  }

  const firstName = profile.name && profile.name.trim().length > 0
    ? profile.name.trim().split(' ')[0]
    : null;

  // Real data: Treinos efetivamente concluídos nesta semana (segunda a domingo)
  const dayOfWeek = (today.getDay() + 6) % 7; // Seg = 0
  const mondayMidnight = new Date(today);
  mondayMidnight.setDate(today.getDate() - dayOfWeek);
  mondayMidnight.setHours(0, 0, 0, 0);

  const completedWorkoutsThisWeek = (sessionsHistory || []).filter((s) => {
    if (!s.isCompleted || !s.startTime) return false;
    return new Date(s.startTime).getTime() >= mondayMidnight.getTime();
  }).length;

  const targetWorkouts = profile.weeklyFrequency && profile.weeklyFrequency > 0
    ? profile.weeklyFrequency
    : 3;

  const goalLabel = profile.goal ? GOAL_LABELS[profile.goal] : null;
  const athleteInitial = (firstName ?? 'A').charAt(0).toUpperCase();

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 sm:py-6 pb-28 space-y-5 sm:space-y-6 animate-in fade-in duration-200">
      {/* Saudação e data */}
      <div className="flex items-start justify-between gap-3 min-w-0">
        <div className="min-w-0">
          <span className="text-xs font-semibold tracking-wider uppercase text-slate-400">
            {displayDate}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5 truncate">
            {firstName ? (
              <>
                {greeting}, <span style={{ color: themeConfig.primaryHex }}>{firstName}</span>!
              </>
            ) : (
              <>
                Olá, <span style={{ color: themeConfig.primaryHex }}>Atleta</span>!
              </>
            )}
          </h1>
          <p className="text-xs text-slate-400 mt-1 truncate">
            {profile.gymName ? (
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Academia: {profile.gymName}</span>
              </span>
            ) : (
              'Seu treino. Sua evolução.'
            )}
          </p>
        </div>

        {/* Indicador do tema ativo */}
        <button
          onClick={onOpenThemeModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-elevated border border-white/10 hover:border-primary-app transition text-xs font-medium text-slate-300 shrink-0"
          title="Clique para trocar o tema"
        >
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: themeConfig.primaryHex }}
          />
          <span className="text-[11px] font-bold">{themeConfig.name}</span>
        </button>
      </div>

      {/* Resumo do atleta — prioridade da tela inicial */}
      <section
        aria-label="Resumo do atleta"
        className="p-4 sm:p-5 rounded-3xl bg-surface-card border border-white/10 space-y-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-2xl bg-primary-surface border border-primary-app/30 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <span className="text-lg font-black text-primary-app">{athleteInitial}</span>
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-black text-white tracking-tight truncate">
              {profile.name && profile.name.trim() ? profile.name.trim() : 'Atleta'}
            </h2>
            <p className="text-xs text-slate-400 truncate">
              {[profile.gymName, goalLabel].filter(Boolean).join(' • ') ||
                'Complete seu perfil para personalizar o acompanhamento.'}
            </p>
          </div>
          <button
            onClick={() => onNavigate('profile')}
            className="ml-auto px-3 py-2 rounded-xl bg-surface-elevated border border-white/10 hover:border-primary-app text-xs font-semibold text-white transition shrink-0"
          >
            Ver perfil
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-center min-w-0">
            <span className="block text-sm font-black text-white truncate">
              {completedWorkoutsThisWeek}/{targetWorkouts}
            </span>
            <span className="block text-[11px] text-slate-400 uppercase tracking-wide truncate">
              Treinos na semana
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-center min-w-0">
            <span className="block text-sm font-black text-white truncate">
              {targetWorkouts}×/sem
            </span>
            <span className="block text-[11px] text-slate-400 uppercase tracking-wide truncate">
              Meta semanal
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-center min-w-0">
            <span className="block text-sm font-black text-white truncate">
              {activePlan ? activePlan.name : 'Sem ficha'}
            </span>
            <span className="block text-[11px] text-slate-400 uppercase tracking-wide truncate">
              Ficha ativa
            </span>
          </div>
        </div>

        {activeSession && !activeSession.isCompleted && (
          <p className="flex items-center gap-2 text-xs text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="truncate">
              Treino em andamento: {activeSession.divisionName}
            </span>
          </p>
        )}
      </section>

      {/* CP18 — Aviso discreto: marcar os aparelhos da academia */}
      {showGymSetupWarning && onOpenEquipments && (
        <button
          type="button"
          onClick={onOpenEquipments}
          className="w-full text-left p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 hover:border-amber-400 transition flex items-center gap-3"
        >
          <Building2 className="w-5 h-5 text-amber-300 shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-bold text-amber-200">
              Marque os aparelhos da sua academia
            </span>
            <span className="block text-xs text-amber-100/70 leading-relaxed">
              Assim o app mostra o que dá pra fazer nela — sem isso, os exercícios aparecem como “Equipamento ausente”.
            </span>
          </span>
          <span className="text-xs font-bold text-amber-300 shrink-0">Marcar →</span>
        </button>
      )}

      {/* CP14 — Treino do dia e recuperação muscular */}
      <TodayWorkoutCard onNavigate={onNavigate} />
      <MuscleRecoveryPanel />

      {/* Banner de perfil incompleto (ação essencial) */}
      {!isProfileConfigured && (
        <div className="p-4 rounded-3xl bg-surface-card border border-primary-app/40 relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-primary-surface flex items-center justify-center shrink-0 border border-primary-app/30 mt-0.5">
              <UserCheck className="w-5 h-5 text-primary-app" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white">Configure seu perfil inicial</h3>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                Cadastre seu nome, academia e meta semanal para personalizar suas métricas e o acompanhamento do treino.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('profile')}
            className="w-full sm:w-auto px-4 py-2 rounded-xl text-on-primary font-bold text-xs uppercase tracking-wider shrink-0 transition text-center"
            style={{
              backgroundColor: themeConfig.primaryHex,
              boxShadow: `0 2px 10px rgba(${themeConfig.rgb}, 0.3)`,
            }}
          >
            Completar Perfil
          </button>
        </div>
      )}

      {/* CP17 — Resumo compacto da ficha (antes "Situação do treino"):
          o cartão "Treino de hoje" já é a única porta de início (iniciar,
          retomar, descanso ou cadastrar ficha), então este bloco não repete
          o CTA nem a lista de divisões: só mostra qual ficha está ativa e
          um atalho discreto para vê-la. Sem ficha e sem sessão em
          andamento, o bloco nem aparece — o "Treino de hoje" já cobre. */}
      {(activePlan || (activeSession && !activeSession.isCompleted)) && (
        <section
          aria-label="Resumo da ficha ativa"
          className="px-4 py-3 rounded-2xl bg-surface-card border border-white/10 flex items-center gap-3 min-w-0"
        >
          <ClipboardList className="w-4 h-4 text-primary-app shrink-0" />
          <p className="text-xs text-slate-300 min-w-0 flex-1 truncate">
            {activeSession && !activeSession.isCompleted ? (
              <>
                <strong className="text-white">Em andamento:</strong> {activeSession.divisionName}
                {' '}({activeSession.exercisesCompleted} exercícios registrados)
              </>
            ) : (
              <>
                <strong className="text-white">Ficha ativa:</strong> {activePlan?.name}
                {' '}· {activePlan?.divisions.length}{' '}
                {activePlan && activePlan.divisions.length === 1 ? 'divisão' : 'divisões'}
              </>
            )}
          </p>
          <button
            onClick={() => onNavigate('plan')}
            className="text-xs font-bold shrink-0 hover:underline"
            style={{ color: themeConfig.primaryHex }}
          >
            Ver ficha
          </button>
        </section>
      )}

      {/* Meta semanal e regularidade */}
      <GoalProgressCard onOpenSettings={() => setIsGoalModalOpen(true)} />

      {/* Resumo semanal automático */}
      <WeeklySummaryCard />

      {/* Modal de metas */}
      <GoalSettingsModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
      />
    </div>
  );
};
