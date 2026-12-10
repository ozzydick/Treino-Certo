/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ClipboardList,
  ArrowRight,
  UserCheck,
  Building2,
  CalendarDays,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useUser } from '../../context/UserContext';
import { useWorkout } from '../../context/WorkoutContext';
import { NavigationTab } from '../../types';
import { GoalProgressCard } from '../goals/GoalProgressCard';
import { GoalSettingsModal } from '../goals/GoalSettingsModal';
import { WeeklySummaryCard } from '../summary/WeeklySummaryCard';
import { TodayWorkoutCard } from './TodayWorkoutCard';
import { MuscleRecoveryPanel } from './MuscleRecoveryPanel';

interface Props {
  onNavigate: (tab: NavigationTab) => void;
  onOpenThemeModal: () => void;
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
export const DashboardPreview: React.FC<Props> = ({ onNavigate, onOpenThemeModal }) => {
  const { themeConfig } = useTheme();
  const { profile, isProfileConfigured } = useUser();
  const { activePlan, activeSession, sessionsHistory } = useWorkout();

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
            <span className="block text-[10px] text-slate-400 uppercase tracking-wide truncate">
              Treinos na semana
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-center min-w-0">
            <span className="block text-sm font-black text-white truncate">
              {targetWorkouts}×/sem
            </span>
            <span className="block text-[10px] text-slate-400 uppercase tracking-wide truncate">
              Meta semanal
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-center min-w-0">
            <span className="block text-sm font-black text-white truncate">
              {activePlan ? activePlan.name : 'Sem ficha'}
            </span>
            <span className="block text-[10px] text-slate-400 uppercase tracking-wide truncate">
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
            className="w-full sm:w-auto px-4 py-2 rounded-xl text-black font-bold text-xs uppercase tracking-wider shrink-0 transition text-center"
            style={{
              backgroundColor: themeConfig.primaryHex,
              boxShadow: `0 2px 10px rgba(${themeConfig.rgb}, 0.3)`,
            }}
          >
            Completar Perfil
          </button>
        </div>
      )}

      {/* Situação do treino: ficha do instrutor e ação principal */}
      <section
        aria-label="Situação do treino"
        className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-white/10 relative overflow-hidden"
      >
        <div
          className="absolute -right-16 -top-16 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: themeConfig.primaryHex }}
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-surface-elevated border border-white/10 text-slate-300 truncate">
              {activeSession && !activeSession.isCompleted
                ? 'Treino em Andamento'
                : activePlan
                ? 'Ficha Ativa do Instrutor'
                : 'Ficha do Instrutor'}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1 shrink-0">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>
                {activeSession && !activeSession.isCompleted
                  ? 'Sessão iniciada'
                  : activePlan
                  ? `${activePlan.divisions.length} divisões`
                  : 'Sem treino ativo'}
              </span>
            </span>
          </div>

          {activeSession && !activeSession.isCompleted ? (
            <div>
              <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="truncate">{activeSession.divisionName}</span>
              </h2>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Você tem uma sessão em execução ({activeSession.exercisesCompleted} exercícios registrados). Continue de onde parou ou conclua suas séries.
              </p>
            </div>
          ) : activePlan ? (
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                {activePlan.name}
              </h2>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {activePlan.divisions.map((d) => d.name).join(' • ')} — Prescrição pronta para execução com cronômetro de descanso e registro de cargas.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                Nenhuma ficha cadastrada ainda
              </h2>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                O <strong>TREINO CERTO</strong> respeita rigorosamente a prescrição do instrutor da sua academia. Você poderá cadastrar sua ficha física (divisões A, B, C, séries e repetições) e acompanhar a execução sem dados fictícios.
              </p>
            </div>
          )}

          {activePlan && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {activePlan.divisions.map((div) => (
                <div
                  key={div.id}
                  className="p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-xs min-w-0"
                >
                  <span className="font-bold text-white block truncate">{div.name}</span>
                  <span className="text-[10px] text-slate-400 truncate block">{div.muscleFocus}</span>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => onNavigate('plan')}
            className="w-full py-3 px-5 rounded-2xl bg-surface-elevated border border-white/10 hover:border-primary-app text-xs font-bold uppercase tracking-wider text-white transition flex items-center justify-center gap-2"
          >
            <ClipboardList className="w-4 h-4 text-primary-app shrink-0" />
            <span className="truncate">
              {activeSession && !activeSession.isCompleted
                ? 'Retomar Treino em Andamento'
                : activePlan
                ? 'Acessar Ficha e Iniciar Treino'
                : 'Cadastrar Minha Ficha de Treino'}
            </span>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        </div>
      </section>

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
