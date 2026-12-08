import type { CountdownResult } from '../lib/countdown';

interface CounterProps {
  countdown: CountdownResult;
}

export function Counter({ countdown }: CounterProps) {
  const { state, days, hours, minutes } = countdown;

  if (state === 'today') {
    return (
      <section
        aria-live="polite"
        className="relative z-20 flex flex-col items-center justify-center px-6 pt-[12.5dvh] text-center text-white"
      >
        <h1
          className="animate-gentle-pulse max-w-[16ch] font-bold uppercase tracking-wide leading-[1.12] drop-shadow-[0_4px_14px_rgba(15,23,42,0.34)]"
          style={{ fontSize: 'clamp(1.75rem, 4.6dvh, 3.1rem)' }}
        >
          HOJE DAREMOS OI A NOVA INTEGRANTE
        </h1>
      </section>
    );
  }

  if (state === 'born') {
    return (
      <section
        aria-live="polite"
        className="relative z-20 flex flex-col items-center justify-center px-6 pt-[15dvh] text-center text-white"
      >
        <h1
          className="animate-gentle-pulse font-bold leading-[1.15] drop-shadow-[0_4px_14px_rgba(15,23,42,0.32)]"
          style={{ fontSize: 'clamp(2.1rem, 5.4dvh, 3.6rem)' }}
        >
          Martina chegou! 💖
        </h1>
      </section>
    );
  }

  const isDaysZero = days === 0;
  const isMinutesOnly = isDaysZero && hours === 0;

  const mainNumber = isMinutesOnly
    ? minutes > 0
      ? String(minutes)
      : '< 1'
    : isDaysZero
      ? String(hours)
      : String(days);

  const unitLabel = isMinutesOnly
    ? minutes <= 1
      ? 'minuto para a'
      : 'minutos para a'
    : isDaysZero
      ? hours === 1
        ? 'hora para a'
        : 'horas para a'
      : days === 1
        ? 'dia para a'
        : 'dias para a';

  const subText = isMinutesOnly
    ? null
    : isDaysZero
      ? `e ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`
      : `e ${hours}h ${String(minutes).padStart(2, '0')}min`;

  return (
    <section
      aria-live="polite"
      className="relative z-20 flex flex-col items-center px-4 pt-[11.6dvh] text-center text-white"
    >
      <div
        className="font-bold leading-[0.94] tabular-nums tracking-tight drop-shadow-[0_5px_14px_rgba(15,23,42,0.3)]"
        style={{ fontSize: 'clamp(5.1rem, 15.6dvh, 10.2rem)' }}
      >
        {mainNumber}
      </div>

      <h1
        className="mt-[1.4dvh] font-bold leading-[1.14] drop-shadow-[0_3px_10px_rgba(15,23,42,0.32)]"
        style={{ fontSize: 'clamp(1.65rem, 4.25dvh, 3rem)' }}
      >
        <span className="block">{unitLabel}</span>
        <span className="block">Martina nascer</span>
      </h1>

      {subText && (
        <p
          className="mt-[0.8dvh] font-semibold tabular-nums text-white drop-shadow-[0_2px_7px_rgba(15,23,42,0.32)]"
          style={{ fontSize: 'clamp(0.88rem, 1.85dvh, 1.18rem)' }}
        >
          {subText}
        </p>
      )}
    </section>
  );
}
