import { useCallback, useState } from 'react';
import { TIMEZONE } from '../lib/countdown';

/**
 * CONTROLE TEMPORÁRIO PARA TESTES (pular/voltar dias).
 * Para reativar rapidamente: altere `ENABLE_DAY_STEPPER_DEBUG` para `true`.
 * Para remover definitivamente no futuro:
 * 1) Delete este arquivo (`src/dev/DayStepperDebug.tsx`).
 * 2) Em `src/App.tsx`, remova as linhas marcadas com `[TEMP DEBUG]`.
 */
export const ENABLE_DAY_STEPPER_DEBUG = false;

const MS_PER_DAY = 86_400_000;

const dateBadgeFormatter = new Intl.DateTimeFormat('pt-BR', {
  timeZone: TIMEZONE,
  day: '2-digit',
  month: '2-digit',
});

const recifeDayKeyFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function parseDayIndex(date: Date): number {
  const [y, m, d] = recifeDayKeyFormatter.format(date).split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / MS_PER_DAY);
}

export function useDayStepperDebug(targetDateIso: string) {
  const [dayOffset, setDayOffset] = useState(0);

  const getNow = useCallback(
    () =>
      ENABLE_DAY_STEPPER_DEBUG
        ? new Date(Date.now() + dayOffset * MS_PER_DAY)
        : new Date(),
    [dayOffset]
  );

  const stepDays = useCallback((delta: number) => {
    if (!ENABLE_DAY_STEPPER_DEBUG) return;
    setDayOffset((prev) => prev + delta);
  }, []);

  const jumpToTargetDay = useCallback(() => {
    if (!ENABLE_DAY_STEPPER_DEBUG) return;
    const todayIndex = parseDayIndex(new Date());
    const targetIndex = parseDayIndex(new Date(targetDateIso));
    setDayOffset(targetIndex - todayIndex);
  }, [targetDateIso]);

  const resetDays = useCallback(() => {
    setDayOffset(0);
  }, []);

  return { dayOffset, getNow, stepDays, jumpToTargetDay, resetDays };
}

interface DayStepperDebugProps {
  dayOffset: number;
  simulatedNow: Date;
  onStep: (delta: number) => void;
  onJumpTarget: () => void;
  onReset: () => void;
}

export function DayStepperDebug({
  dayOffset,
  simulatedNow,
  onStep,
  onJumpTarget,
  onReset,
}: DayStepperDebugProps) {
  if (!ENABLE_DAY_STEPPER_DEBUG) {
    return null;
  }

  const offsetText =
    dayOffset === 0 ? 'hoje' : dayOffset > 0 ? `+${dayOffset}d` : `${dayOffset}d`;

  return (
    <div
      role="region"
      aria-label="Controle temporário de teste de datas"
      className="fixed bottom-[max(0.65rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/40 bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => onStep(-1)}
        aria-label="Voltar 1 dia"
        title="Voltar 1 dia"
        className="rounded-full bg-white/15 px-2.5 py-1 transition hover:bg-white/25 active:scale-95"
      >
        -1d
      </button>

      <button
        type="button"
        onClick={onReset}
        aria-label="Voltar para a data real"
        title="Clique para voltar à data real"
        className="min-w-[78px] rounded-full px-2 py-1 text-center tabular-nums transition hover:bg-white/15"
      >
        {dateBadgeFormatter.format(simulatedNow)} ({offsetText})
      </button>

      <button
        type="button"
        onClick={() => onStep(1)}
        aria-label="Avançar 1 dia"
        title="Avançar 1 dia"
        className="rounded-full bg-white/15 px-2.5 py-1 transition hover:bg-white/25 active:scale-95"
      >
        +1d
      </button>

      <button
        type="button"
        onClick={onJumpTarget}
        aria-label="Pular para o dia da festa"
        title="Ir direto para o dia 14/12"
        className="rounded-full bg-pink-600 px-2.5 py-1 transition hover:bg-pink-500 active:scale-95"
      >
        🎉
      </button>
    </div>
  );
}
