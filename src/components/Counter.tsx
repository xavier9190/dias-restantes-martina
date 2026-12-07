import type { CSSProperties } from 'react';
import type { CountdownResult } from '../lib/countdown';

interface CounterProps {
  countdown: CountdownResult;
}

const CONFETTI_PIECES = [
  { left: '8%', color: '#F472B6', delay: '0s', duration: '4.2s' },
  { left: '16%', color: '#FDE047', delay: '-1.3s', duration: '4.8s' },
  { left: '25%', color: '#60A5FA', delay: '-2.6s', duration: '4.1s' },
  { left: '34%', color: '#4ADE80', delay: '-0.7s', duration: '5.0s' },
  { left: '43%', color: '#F472B6', delay: '-3.1s', duration: '4.4s' },
  { left: '54%', color: '#C084FC', delay: '-1.8s', duration: '4.7s' },
  { left: '63%', color: '#FDE047', delay: '-0.4s', duration: '4.3s' },
  { left: '72%', color: '#60A5FA', delay: '-2.2s', duration: '4.9s' },
  { left: '81%', color: '#4ADE80', delay: '-3.5s', duration: '4.5s' },
  { left: '90%', color: '#FB7185', delay: '-1.1s', duration: '4.6s' },
];

export function Counter({ countdown }: CounterProps) {
  const { state, days, hours } = countdown;

  if (state === 'today') {
    return (
      <section
        aria-live="polite"
        className="relative z-20 flex flex-col items-center justify-center px-6 pt-[13dvh] text-center text-white"
      >
        <h1
          className="animate-gentle-pulse max-w-[16ch] font-bold uppercase tracking-wide leading-[1.12] drop-shadow-[0_4px_14px_rgba(15,23,42,0.3)]"
          style={{ fontSize: 'clamp(1.75rem, 4.6dvh, 3.1rem)' }}
        >
          HOJE DAREMOS OI A NOVA INTEGRANTE
        </h1>
      </section>
    );
  }

  if (state === 'born') {
    return (
      <>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {CONFETTI_PIECES.map((piece, idx) => (
            <span
              key={idx}
              className="animate-confetti absolute top-0 h-3 w-2 rounded-sm"
              style={
                {
                  left: piece.left,
                  backgroundColor: piece.color,
                  '--confetti-delay': piece.delay,
                  '--confetti-duration': piece.duration,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <section
          aria-live="polite"
          className="relative z-20 flex flex-col items-center justify-center px-6 pt-[15dvh] text-center text-white"
        >
          <h1
            className="animate-gentle-pulse font-bold leading-[1.15] drop-shadow-[0_4px_14px_rgba(15,23,42,0.28)]"
            style={{ fontSize: 'clamp(2.1rem, 5.4dvh, 3.6rem)' }}
          >
            Martina chegou! 💖
          </h1>
        </section>
      </>
    );
  }

  const isHoursOnly = days === 0;
  const mainNumber = isHoursOnly ? (hours > 0 ? String(hours) : '< 1') : String(days);
  const unitLabel = isHoursOnly
    ? hours === 1
      ? 'hora para a'
      : 'horas para a'
    : days === 1
      ? 'dia para a'
      : 'dias para a';

  const hoursSubtitle =
    hours === 1 ? 'e 1 hora' : `e ${hours} horas`;

  return (
    <section
      aria-live="polite"
      className="relative z-20 flex flex-col items-center px-4 pt-[9.6dvh] text-center text-white"
    >
      <div
        className="font-bold leading-[0.95] tabular-nums tracking-tight drop-shadow-[0_5px_14px_rgba(15,23,42,0.26)]"
        style={{ fontSize: 'clamp(4.9rem, 15dvh, 9.6rem)' }}
      >
        {mainNumber}
      </div>

      <h1
        className="mt-[1.4dvh] font-semibold leading-[1.14] drop-shadow-[0_3px_10px_rgba(15,23,42,0.24)]"
        style={{ fontSize: 'clamp(1.6rem, 4.15dvh, 2.95rem)' }}
      >
        <span className="block">{unitLabel}</span>
        <span className="block">Martina nascer</span>
      </h1>

      {!isHoursOnly && (
        <p
          className="mt-[0.8dvh] font-medium tabular-nums text-white/95 drop-shadow-[0_2px_6px_rgba(15,23,42,0.22)]"
          style={{ fontSize: 'clamp(0.88rem, 1.85dvh, 1.18rem)' }}
        >
          {hoursSubtitle}
        </p>
      )}
    </section>
  );
}
