import type { ThemeMode } from '../lib/theme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDay = theme === 'day';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDay ? 'Alternar para tema noite' : 'Alternar para tema dia'}
      title={isDay ? 'Testar tema noite' : 'Testar tema dia'}
      className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white shadow-sm backdrop-blur-md transition hover:bg-white/35 active:scale-95"
    >
      {isDay ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-yellow-200" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path
            strokeLinecap="round"
            d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
          />
        </svg>
      )}
    </button>
  );
}
