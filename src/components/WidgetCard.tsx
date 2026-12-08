import type { CSSProperties } from 'react';
import type { CountdownResult } from '../lib/countdown';
import type { ThemeMode } from '../lib/theme';
import { Confetti } from './Confetti';

export type WidgetSize = 'small' | 'medium';

interface WidgetCardProps {
  countdown: CountdownResult;
  theme: ThemeMode;
  size: WidgetSize;
  className?: string;
}

function MiniSun({ compact }: { compact: boolean }) {
  return (
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[0_2px_8px_rgba(250,204,21,0.65)] ${
        compact ? 'h-[12cqh] w-[12cqh]' : 'h-[14cqh] w-[14cqh]'
      }`}
      fill="none"
    >
      <g stroke="#FEF08A" strokeWidth="4.5" strokeLinecap="round" opacity="0.92">
        <line x1="40" y1="6" x2="40" y2="14" />
        <line x1="40" y1="66" x2="40" y2="74" />
        <line x1="6" y1="40" x2="14" y2="40" />
        <line x1="66" y1="40" x2="74" y2="40" />
        <line x1="16" y1="16" x2="21.5" y2="21.5" />
        <line x1="58.5" y1="58.5" x2="64" y2="64" />
        <line x1="64" y1="16" x2="58.5" y2="21.5" />
        <line x1="21.5" y1="58.5" x2="16" y2="64" />
      </g>
      <circle cx="40" cy="40" r="20" fill="#FDE047" />
      <circle cx="40" cy="40" r="15" fill="#FEF08A" opacity="0.7" />
    </svg>
  );
}

function MiniMoon({ compact }: { compact: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[0_2px_8px_rgba(254,240,138,0.5)] ${
        compact ? 'h-[11cqh] w-[11cqh]' : 'h-[13cqh] w-[13cqh]'
      }`}
      fill="none"
    >
      <path
        d="M42.5 11.5C34.2 12.2 27.6 19.2 27.6 27.7C27.6 36.7 34.9 44 43.9 44C46.5 44 49 43.4 51.2 42.3C48.1 48.6 41.6 53 34 53C23.5 53 15 44.5 15 34C15 23.5 23.5 15 34 15C37 15 39.9 15.7 42.5 17V11.5Z"
        fill="#FEF08A"
      />
    </svg>
  );
}

function MiniCloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 96" className={className} fill="none" aria-hidden="true">
      <path
        d="M26 84H194C207.2 84 216 74.6 216 63.2C216 52.8 208 44.2 197.4 42.8C194.8 24.4 179.2 10.4 160.2 10.4C150.2 10.4 141.1 14.3 134.4 20.8C127.6 9.8 115.4 2.4 101.4 2.4C80.1 2.4 62.8 19.3 62.2 40.3C59.8 39.7 57.3 39.4 54.7 39.4C37.6 39.4 23.8 53.1 23.4 70.1C14.8 71.2 8 76.2 8 81.2C8 82.9 16.2 84 26 84Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function WidgetStars() {
  const stars = [
    { x: 10, y: 20, r: 1.4, color: '#FEF08A', delay: '0.1s' },
    { x: 18, y: 34, r: 1.7, color: '#FFFFFF', delay: '0.8s' },
    { x: 26, y: 15, r: 1.3, color: '#FEF9C3', delay: '1.3s' },
    { x: 35, y: 28, r: 1.4, color: '#FFFFFF', delay: '0.4s' },
    { x: 66, y: 18, r: 1.5, color: '#FEF08A', delay: '1.1s' },
    { x: 75, y: 32, r: 1.8, color: '#FFFFFF', delay: '0.3s' },
    { x: 84, y: 16, r: 1.4, color: '#FEF9C3', delay: '1.7s' },
    { x: 90, y: 36, r: 1.5, color: '#FFFFFF', delay: '0.9s' },
    { x: 22, y: 58, r: 1.3, color: '#FEF08A', delay: '1.5s' },
    { x: 78, y: 56, r: 1.4, color: '#FFFFFF', delay: '0.6s' },
  ];

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g stroke="#CBD5E1" strokeWidth="0.35" opacity="0.38">
        <line x1="10" y1="20" x2="18" y2="34" />
        <line x1="18" y1="34" x2="26" y2="15" />
        <line x1="66" y1="18" x2="75" y2="32" />
        <line x1="75" y1="32" x2="84" y2="16" />
      </g>
      {stars.map((s, idx) => (
        <circle
          key={idx}
          cx={s.x}
          cy={s.y}
          r={s.r * 0.45}
          fill={s.color}
          className="animate-twinkle"
          style={
            {
              '--twinkle-duration': '3s',
              '--twinkle-delay': s.delay,
              transformOrigin: `${s.x}px ${s.y}px`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}

function WidgetFence({ pickets }: { pickets: number[] }) {
  return (
    <svg
      viewBox="0 0 400 74"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[15%] w-full drop-shadow-[0_-1px_4px_rgba(66,32,6,0.2)]"
    >
      <g stroke="#422006" strokeWidth="2.2">
        <rect x="-4" y="24" width="408" height="10" fill="#854D0E" />
        <rect x="-4" y="50" width="408" height="10" fill="#854D0E" />
      </g>
      {pickets.map((x) => (
        <g key={x}>
          <path
            d={`M${x} 13 L${x + 12} 3 L${x + 24} 13 L${x + 24} 76 L${x} 76 Z`}
            fill="#A16207"
            stroke="#422006"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx={x + 12} cy="29" r="2.2" fill="#422006" />
          <circle cx={x + 12} cy="55" r="2.2" fill="#422006" />
        </g>
      ))}
    </svg>
  );
}

function WidgetHerd({
  isParty,
  size,
}: {
  isParty: boolean;
  size: WidgetSize;
}) {
  const suffix = isParty ? '-festa' : '';
  const items =
    size === 'small'
      ? [
          { href: isParty ? '/herd/mini-vaquinha-festa.svg' : '', kind: 'cow', x: 96, y: 38, s: 0.72, flip: false },
          { href: isParty ? '/herd/mini-ovelha-festa.svg' : '', kind: 'sheep', x: 200, y: 26, s: 0.72, flip: false },
          { href: isParty ? '/herd/mini-cavalo-festa.svg' : '', kind: 'horse', x: 304, y: 36, s: 0.72, flip: true },
        ]
      : [
          { href: isParty ? '/herd/mini-vaquinha-festa.svg' : '', kind: 'cow', x: 64, y: 24, s: 0.65, flip: false },
          { href: isParty ? '/herd/mini-cavalo-festa.svg' : '', kind: 'horse', x: 148, y: 15, s: 0.62, flip: false },
          { href: isParty ? '/herd/mini-ovelha-festa.svg' : '', kind: 'sheep', x: 248, y: 16, s: 0.64, flip: false },
          { href: isParty ? '/herd/mini-vaquinha-festa.svg' : '', kind: 'cow', x: 336, y: 24, s: 0.65, flip: true },
        ];

  void suffix;

  return (
    <svg
      viewBox="0 0 400 72"
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-full w-full"
    >
      {items.map((item, idx) => {
        const transform = item.flip
          ? `translate(${item.x} ${item.y}) scale(${-item.s} ${item.s})`
          : `translate(${item.x} ${item.y}) scale(${item.s})`;

        if (isParty && item.href) {
          return (
            <g key={idx} transform={transform}>
              <image href={item.href} x={-24} y={-28} width={48} height={46} />
            </g>
          );
        }

        if (item.kind === 'cow') {
          return (
            <g key={idx} transform={transform}>
              <ellipse cx="0" cy="14" rx="15" ry="3.5" fill="#166534" opacity="0.22" />
              <rect x="-10" y="6" width="4" height="8" rx="1.5" fill="#FFF" stroke="#1E293B" strokeWidth="1.2" />
              <rect x="4" y="6" width="4" height="8" rx="1.5" fill="#FFF" stroke="#1E293B" strokeWidth="1.2" />
              <ellipse cx="-2" cy="2" rx="12" ry="7.5" fill="#FFF" stroke="#1E293B" strokeWidth="1.3" />
              <path d="M-9 -2 Q-4 -4 -3 0 Q-6 3 -10 1 Z" fill="#334155" />
              <circle cx="9.5" cy="-3" r="6.2" fill="#FFF" stroke="#1E293B" strokeWidth="1.3" />
              <circle cx="7.6" cy="-4" r="1.1" fill="#0F172A" />
              <circle cx="11.4" cy="-3.8" r="1.1" fill="#0F172A" />
              <ellipse cx="10" cy="0.4" rx="4.5" ry="3" fill="#FDA4AF" stroke="#1E293B" strokeWidth="1.1" />
            </g>
          );
        }

        if (item.kind === 'horse') {
          return (
            <g key={idx} transform={transform}>
              <ellipse cx="0" cy="14" rx="13" ry="3.2" fill="#166534" opacity="0.22" />
              <path d="M10 -1 Q17 -4 15 4 Q12 4 10 1 Z" fill="#991B1B" stroke="#1E293B" strokeWidth="1.1" />
              <rect x="-8" y="6" width="3.5" height="8" rx="1.4" fill="#CA8A04" stroke="#1E293B" strokeWidth="1.15" />
              <rect x="5" y="6" width="3.5" height="8" rx="1.4" fill="#CA8A04" stroke="#1E293B" strokeWidth="1.15" />
              <path d="M-9 -9 L-3 -9 L-3 -1 L10 -1 C12 -1 13 2 11 6.5 L-9 6.5 Z" fill="#D97706" stroke="#1E293B" strokeWidth="1.2" />
              <path d="M-3 -12 Q2 -10 1 -6 Q3 -4 1 -1 L-3 -1 Z" fill="#991B1B" stroke="#1E293B" strokeWidth="1.1" />
              <rect x="-12" y="-12" width="9.5" height="8.5" rx="3" fill="#D97706" stroke="#1E293B" strokeWidth="1.2" />
              <ellipse cx="-12.5" cy="-7.2" rx="3.4" ry="3.2" fill="#FDE2E4" stroke="#1E293B" strokeWidth="1.1" />
              <circle cx="-7.2" cy="-8.6" r="1.2" fill="#0F172A" />
            </g>
          );
        }

        return (
          <g key={idx} transform={transform}>
            <ellipse cx="0" cy="14" rx="13" ry="3.3" fill="#166534" opacity="0.22" />
            <rect x="-9" y="6.5" width="3.5" height="7" rx="1.4" fill="#FED7AA" stroke="#4A332D" strokeWidth="1.1" />
            <rect x="4" y="6.5" width="3.5" height="7" rx="1.4" fill="#FED7AA" stroke="#4A332D" strokeWidth="1.1" />
            <path d="M-11 2 C-13 -2 -10 -7 -5 -7 C-2 -9 4 -9 7 -7 C12 -7 14 -2 12 2 C14 6 10 9 5 8 C2 10 -4 10 -7 8 C-12 9 -14 5 -11 2 Z" fill="#FFFDF9" stroke="#4A332D" strokeWidth="1.2" />
            <ellipse cx="-2" cy="-3.5" rx="6.2" ry="5.2" fill="#FFEDD5" stroke="#4A332D" strokeWidth="1.15" />
            <circle cx="-4.2" cy="-4.2" r="1.1" fill="#291D19" />
            <circle cx="0.2" cy="-4.2" r="1.1" fill="#291D19" />
          </g>
        );
      })}
    </svg>
  );
}

export function WidgetCard({
  countdown,
  theme,
  size,
  className = '',
}: WidgetCardProps) {
  const isDay = theme === 'day';
  const isParty = countdown.state === 'today' || countdown.state === 'born';
  const isSmall = size === 'small';
  const { state, days, hours, minutes, seconds, milliseconds } = countdown;

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const pad3 = (n: number) => String(n).padStart(3, '0');

  const isDaysZero = state === 'counting' && days === 0;
  const isHoursZero = isDaysZero && hours === 0;
  const isMinutesZero = isHoursZero && minutes === 0;
  const mainNumber = isMinutesZero
    ? String(seconds)
    : isHoursZero
      ? String(minutes)
      : isDaysZero
        ? String(hours)
        : String(days);
  const unitText = isMinutesZero
    ? seconds === 1
      ? 'segundo para a Martina nascer'
      : 'segundos para a Martina nascer'
    : isHoursZero
      ? minutes === 1
        ? 'minuto para a Martina nascer'
        : 'minutos para a Martina nascer'
      : isDaysZero
        ? hours === 1
          ? 'hora para a Martina nascer'
          : 'horas para a Martina nascer'
        : days === 1
          ? 'dia para a Martina nascer'
          : 'dias para a Martina nascer';
  const subText = isMinutesZero
    ? `.${pad3(milliseconds)}ms`
    : isHoursZero
      ? `e ${pad2(seconds)}s .${pad3(milliseconds)}`
      : isDaysZero
        ? `e ${pad2(minutes)}m ${pad2(seconds)}s .${pad3(milliseconds)}`
        : `e ${hours}h ${pad2(minutes)}m ${pad2(seconds)}s .${pad3(milliseconds)}`;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        containerType: 'size',
        background:
          'linear-gradient(180deg, #FBCFE8 0%, #FBD6EA 45%, #FCE7F3 72%, #FDF2F8 100%)',
      }}
    >
      {/* Domo Dia / Noite no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[144%] h-[42%] overflow-hidden"
        style={{
          borderBottomLeftRadius: '50% 82%',
          borderBottomRightRadius: '50% 82%',
          background: isDay
            ? 'linear-gradient(180deg, #60A5FA 0%, #93C5FD 50%, #BAE6FD 82%, rgba(251, 207, 232, 0) 100%)'
            : 'linear-gradient(180deg, #0B132B 0%, #1E293B 54%, #3B426E 84%, rgba(251, 207, 232, 0) 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 72%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 72%, rgba(0,0,0,0) 100%)',
        }}
      >
        {!isDay && <WidgetStars />}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2">
          {isDay ? <MiniSun compact={isSmall} /> : <MiniMoon compact={isSmall} />}
        </div>
      </div>

      {/* Nuvens laterais */}
      <MiniCloud className="pointer-events-none absolute top-[6%] -right-[5%] w-[28%] opacity-90" />
      <MiniCloud className="pointer-events-none absolute top-[18%] -left-[6%] w-[26%] opacity-90" />
      <MiniCloud className="pointer-events-none absolute top-[54%] -left-[7%] w-[22%] opacity-85" />

      {/* Corações e sparkles sutis */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] left-[24%] h-[4.5cqh] w-[4.5cqh] text-white/70 -rotate-12"
        fill="currentColor"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] right-[12%] h-[4.5cqh] w-[4.5cqh] text-white/80"
        fill="currentColor"
      >
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </svg>

      {isParty && <Confetti />}

      {/* Conteúdo principal: layout quadrado (2x2) vs retangular (4x2) */}
      {isSmall ? (
        <>
          {/* Contador centralizado no topo */}
          <div className="relative z-20 flex flex-col items-center px-[6%] pt-[12cqh] text-center text-white">
            {state === 'today' ? (
              <p
                className="font-bold uppercase leading-[1.12] drop-shadow-[0_2px_8px_rgba(15,23,42,0.34)]"
                style={{ fontSize: '8.2cqh' }}
              >
                HOJE DAREMOS OI A NOVA INTEGRANTE
              </p>
            ) : state === 'born' ? (
              <p
                className="font-bold leading-[1.12] drop-shadow-[0_2px_8px_rgba(15,23,42,0.34)]"
                style={{ fontSize: '9.5cqh' }}
              >
                Martina chegou! 💖
              </p>
            ) : (
              <>
                <span
                  className="font-bold leading-[0.92] tabular-nums drop-shadow-[0_3px_10px_rgba(15,23,42,0.3)]"
                  style={{ fontSize: '21cqh' }}
                >
                  {mainNumber}
                </span>
                <span
                  className="mt-[1.2cqh] font-bold leading-[1.1] drop-shadow-[0_2px_7px_rgba(15,23,42,0.32)]"
                  style={{ fontSize: '5.5cqh' }}
                >
                  {unitText}
                </span>
                {subText && (
                  <span
                    className="mt-[0.6cqh] font-semibold tabular-nums text-white/95 drop-shadow-[0_2px_5px_rgba(15,23,42,0.3)]"
                    style={{ fontSize: '4.1cqh' }}
                  >
                    {subText}
                  </span>
                )}
              </>
            )}
          </div>

          {/* 3 mascotes flutuantes menores */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[4%] top-[47%] z-20 h-[24%]"
          >
            <div className="animate-mascot-horse absolute left-[1%] top-[2%] flex h-[86%] w-[32%] items-center justify-center">
              <img
                src={isParty ? '/cavalo-festa.png' : '/cavalo.png'}
                alt=""
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(15,23,42,0.18)]"
              />
            </div>
            <div className="animate-mascot-sheep absolute left-1/2 -translate-x-1/2 top-[12%] z-10 flex h-[88%] w-[34%] items-center justify-center">
              <img
                src={isParty ? '/ovelha-festa.png' : '/ovelha.png'}
                alt=""
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(15,23,42,0.18)]"
              />
            </div>
            <div className="animate-mascot-cow absolute right-[1%] top-[4%] flex h-[84%] w-[35%] items-center justify-center">
              <img
                src={isParty ? '/vaquinha-festa.png' : '/vaquinha.png'}
                alt=""
                draggable={false}
                className={`h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(15,23,42,0.18)] ${
                  isParty ? '' : 'scale-[1.2]'
                }`}
              />
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Layout retangular 4x2: contador à esquerda + 3 mascotes menores à direita */}
          <div className="relative z-20 flex h-[72%] items-center justify-between px-[5%] pt-[5cqh]">
            <div className="flex w-[48%] flex-col items-center text-center text-white">
              {state === 'today' ? (
                <p
                  className="font-bold uppercase leading-[1.1] drop-shadow-[0_3px_10px_rgba(15,23,42,0.34)]"
                  style={{ fontSize: '9.5cqh' }}
                >
                  HOJE DAREMOS OI A NOVA INTEGRANTE
                </p>
              ) : state === 'born' ? (
                <p
                  className="font-bold leading-[1.12] drop-shadow-[0_3px_10px_rgba(15,23,42,0.34)]"
                  style={{ fontSize: '11cqh' }}
                >
                  Martina chegou! 💖
                </p>
              ) : (
                <>
                  <span
                    className="font-bold leading-[0.9] tabular-nums drop-shadow-[0_4px_12px_rgba(15,23,42,0.32)]"
                    style={{ fontSize: '28cqh' }}
                  >
                    {mainNumber}
                  </span>
                  <span
                    className="mt-[1.4cqh] font-bold leading-[1.1] drop-shadow-[0_2px_8px_rgba(15,23,42,0.32)]"
                    style={{ fontSize: '6.8cqh' }}
                  >
                    {unitText}
                  </span>
                  {subText && (
                    <span
                      className="mt-[0.8cqh] font-semibold tabular-nums text-white/95 drop-shadow-[0_2px_6px_rgba(15,23,42,0.3)]"
                      style={{ fontSize: '5.2cqh' }}
                    >
                      {subText}
                    </span>
                  )}
                </>
              )}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none relative h-[76%] w-[50%]"
            >
              <div className="animate-mascot-horse absolute left-0 top-[6%] flex h-[78%] w-[34%] items-center justify-center">
                <img
                  src={isParty ? '/cavalo-festa.png' : '/cavalo.png'}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-contain drop-shadow-[0_5px_10px_rgba(15,23,42,0.18)]"
                />
              </div>
              <div className="animate-mascot-sheep absolute left-1/2 -translate-x-1/2 top-[16%] z-10 flex h-[80%] w-[36%] items-center justify-center">
                <img
                  src={isParty ? '/ovelha-festa.png' : '/ovelha.png'}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-contain drop-shadow-[0_5px_10px_rgba(15,23,42,0.18)]"
                />
              </div>
              <div className="animate-mascot-cow absolute right-0 top-[8%] flex h-[76%] w-[36%] items-center justify-center">
                <img
                  src={isParty ? '/vaquinha-festa.png' : '/vaquinha.png'}
                  alt=""
                  draggable={false}
                  className={`h-full w-full object-contain drop-shadow-[0_5px_10px_rgba(15,23,42,0.18)] ${
                    isParty ? '' : 'scale-[1.2]'
                  }`}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Morro verde curvo com mini rebanho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[72%] bottom-0 z-10 overflow-hidden"
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[145%] w-[142%] border-t-[3px] border-[#BBF7D0]"
          style={{
            borderTopLeftRadius: '50% 42%',
            borderTopRightRadius: '50% 42%',
            background:
              'radial-gradient(68% 48% at 50% 18%, #9AE66E 0%, #86EFAC 38%, #68C964 76%, #4ADE80 100%)',
          }}
        />
        <WidgetHerd isParty={isParty} size={size} />
      </div>

      {/* Cerca de madeira na base */}
      <WidgetFence
        pickets={
          isSmall
            ? [16, 84, 152, 220, 288, 356]
            : [12, 62, 112, 162, 212, 262, 312, 362]
        }
      />
    </div>
  );
}
