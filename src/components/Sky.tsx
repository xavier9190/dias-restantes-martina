import type { CountdownState } from '../lib/countdown';
import type { ThemeMode } from '../lib/theme';
import { Clouds } from './Clouds';
import { Moon } from './Moon';
import { Stars } from './Stars';
import { Sun } from './Sun';

interface SkyProps {
  theme: ThemeMode;
  countdownState: CountdownState;
}

function HeartIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function SparkleIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export function Sky({ theme, countdownState }: SkyProps) {
  const isDay = theme === 'day';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #FBCFE8 0%, #FCE7F3 46%, #FDF2F8 72%, #FDF2F8 100%)',
      }}
    >
      {/* Domo semicircular invertido no topo (~38% da altura) com dissolução suave no rosa */}
      <div
        className="absolute -top-[4%] left-1/2 -translate-x-1/2 w-[142%] h-[42%] overflow-hidden transition-all duration-700"
        style={{
          borderBottomLeftRadius: '50% 82%',
          borderBottomRightRadius: '50% 82%',
          background: isDay
            ? 'linear-gradient(180deg, #60A5FA 0%, #93C5FD 48%, #BAE6FD 78%, rgba(251, 207, 232, 0) 100%)'
            : 'linear-gradient(180deg, #0B132B 0%, #1E293B 54%, #3B426E 84%, rgba(251, 207, 232, 0) 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 70%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 70%, rgba(0,0,0,0) 100%)',
        }}
      >
        {isDay ? <Sun /> : (
          <>
            <Stars />
            <Moon />
          </>
        )}
      </div>

      {/* Nuvens no domo e nas bordas do céu rosa */}
      <Clouds theme={theme} />

      {/* Corações brancos semitransparentes espalhados (como na referência) */}
      <HeartIcon className="absolute top-[9.2%] left-[30.5%] h-3 w-3 text-white/65 -rotate-12" />
      <HeartIcon className="absolute top-[12.4%] left-[21.5%] h-5 w-5 text-white/55 -rotate-12" />
      <HeartIcon className="absolute top-[40.7%] left-[53.5%] h-4 w-4 text-white/75" />
      <HeartIcon className="absolute top-[43.4%] left-[64.5%] h-3.5 w-3.5 text-white/75" />
      <HeartIcon className="absolute top-[44.4%] left-[72%] h-3 w-3 text-white/75" />

      {/* Sparkles / estrelinhas de 4 pontas e pontinhos brilhantes */}
      <SparkleIcon className="absolute top-[17.6%] left-[88%] h-4.5 w-4.5 text-white/75" />
      <SparkleIcon className="absolute top-[20.1%] left-[83%] h-2.5 w-2.5 text-white/70" />
      <span className="absolute top-[21.8%] left-[89.5%] h-1.5 w-1.5 rounded-full bg-white/75" />

      <SparkleIcon className="absolute top-[38.8%] left-[8.8%] h-5 w-5 text-white/80" />
      <SparkleIcon className="absolute top-[40.9%] left-[6.6%] h-2.5 w-2.5 text-white/70" />
      <span className="absolute top-[37.2%] left-[12.8%] h-1.5 w-1.5 rounded-full bg-white/75" />

      <SparkleIcon className="absolute top-[64.8%] left-[89.5%] h-5 w-5 text-white/75" />

      {/* Corações e sparkles extras no dia 14 */}
      {countdownState === 'today' && (
        <>
          <HeartIcon className="animate-gentle-pulse absolute top-[35%] left-[22%] h-5 w-5 text-white/80 -rotate-6" />
          <HeartIcon className="animate-gentle-pulse absolute top-[35%] right-[22%] h-5 w-5 text-white/80 rotate-6" />
          <SparkleIcon className="animate-twinkle absolute top-[18%] left-[18%] h-4 w-4 text-yellow-100/90" />
          <SparkleIcon className="animate-twinkle absolute top-[18%] right-[18%] h-4 w-4 text-yellow-100/90" />
        </>
      )}
    </div>
  );
}
