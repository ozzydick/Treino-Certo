/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import {
  MuscleRecovery,
  MUSCLE_RECOVERY_STATUS_LABELS,
  formatLastTrainedAt,
} from '../../utils/todayWorkout';

interface RecoveryConfirmModalProps {
  isOpen: boolean;
  divisionName: string;
  recovering: MuscleRecovery[];
  isConfirming?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * CP14 — Aviso ao iniciar uma divisão cujos músculos principais ainda estão
 * em recuperação. Não bloqueia: o usuário decide se treina mesmo assim.
 */
export const RecoveryConfirmModal: React.FC<RecoveryConfirmModalProps> = ({
  isOpen,
  divisionName,
  recovering,
  isConfirming = false,
  onConfirm,
  onCancel,
}) => {
  const { themeConfig } = useTheme();
  const trapRef = useFocusTrap<HTMLDivElement>(onCancel, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div ref={trapRef} className="w-full max-w-sm bg-surface-card border border-white/10 rounded-2xl p-5 space-y-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-white">Músculo em recuperação</h3>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              O {divisionName} trabalha grupos que você treinou recentemente. Quer
              treinar mesmo assim?
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {recovering.map((r) => (
            <div
              key={r.muscleGroup}
              className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-surface-elevated border border-white/5 text-xs"
            >
              <span className="font-bold text-white">{r.label}</span>
              <span className="text-slate-400 text-right">
                {r.status === 'today'
                  ? `Treinado hoje · ${MUSCLE_RECOVERY_STATUS_LABELS[r.status]}`
                  : `${formatLastTrainedAt(r.lastTrainedAtMs)} · recupera em ~${Math.ceil(
                      r.hoursUntilRecovered
                    )}h`}
              </span>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed">
          Os limiares são um guia de regularidade (grupos grandes 72h, demais 48h),
          não uma prescrição médica. Se sentir dor ou fadiga, descanse.
        </p>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={isConfirming}
            className="flex-1 px-3 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isConfirming}
            className="flex-1 px-3 py-2.5 rounded-xl text-xs font-bold text-on-primary shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
            style={{ backgroundColor: themeConfig.primaryHex }}
          >
            <span>{isConfirming ? 'Iniciando...' : 'Treinar mesmo assim'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
