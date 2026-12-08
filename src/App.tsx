import { useEffect, useState } from 'react';
import { Confetti } from './components/Confetti';
import { Counter } from './components/Counter';
import { Fence } from './components/Fence';
import { Field } from './components/Field';
import { InstallModal } from './components/InstallModal';
import { Mascots } from './components/Mascots';
import { NotificationBell } from './components/NotificationBell';
import { ShareButton } from './components/ShareButton';
import { Sky } from './components/Sky';
import { WidgetPage } from './components/WidgetPage';
import { TARGET_DATE } from './config';
import { DayStepperDebug, useDayStepperDebug } from './dev/DayStepperDebug'; // [TEMP DEBUG]
import { NotificationTestDebug } from './dev/NotificationTestDebug'; // [TEMP NOTIFY DEBUG]
import { getCountdown } from './lib/countdown';
import { applyThemeColorMeta, getAutoTheme, type ThemeMode } from './lib/theme';

function isWidgetRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return (
    window.location.pathname === '/widget' ||
    window.location.pathname === '/widget/' ||
    params.get('widget') === '1'
  );
}

export default function App() {
  const debugClock = useDayStepperDebug(TARGET_DATE); // [TEMP DEBUG]
  const [countdown, setCountdown] = useState(() =>
    getCountdown(debugClock.getNow(), TARGET_DATE)
  );
  // Tema automático estrito conforme horário real do dispositivo (06:00–17:59 dia, 18:00–05:59 noite)
  const [theme, setTheme] = useState<ThemeMode>(() => getAutoTheme(new Date()));
  const [pushSubscribed, setPushSubscribed] = useState(false);

  const isParty = countdown.state === 'today' || countdown.state === 'born';

  useEffect(() => {
    applyThemeColorMeta(theme);
  }, [theme]);

  useEffect(() => {
    const refreshCountdown = () => {
      setCountdown(getCountdown(debugClock.getNow(), TARGET_DATE));
    };

    const refreshTheme = () => {
      setTheme(getAutoTheme(new Date()));
    };

    refreshCountdown();
    refreshTheme();

    const tickMs = countdown.state === 'counting' ? 50 : 60_000;
    const tickId = window.setInterval(refreshCountdown, tickMs);
    const themeId = window.setInterval(refreshTheme, 60_000);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshCountdown();
        refreshTheme();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearInterval(tickId);
      window.clearInterval(themeId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [debugClock.getNow, countdown.state]);

  if (isWidgetRoute()) {
    return <WidgetPage countdown={countdown} theme={theme} />;
  }

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden">
      <Sky theme={theme} countdownState={countdown.state} />

      {isParty && <Confetti />}

      <NotificationBell externalSubscribed={pushSubscribed} />

      <a
        href="/widget"
        aria-label="Configurar widget na tela inicial"
        title="Widget na tela inicial"
        className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-15 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white shadow-sm backdrop-blur-md transition hover:bg-white/35 active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      </a>

      <ShareButton
        targetDateIso={TARGET_DATE}
        getNow={debugClock.getNow}
        theme={theme}
      />

      <Counter countdown={countdown} />
      <Mascots isParty={isParty} />
      <Field isParty={isParty} />
      <Fence />

      <DayStepperDebug // [TEMP DEBUG]
        dayOffset={debugClock.dayOffset}
        simulatedNow={debugClock.getNow()}
        onStep={debugClock.stepDays}
        onJumpTarget={debugClock.jumpToTargetDay}
        onReset={debugClock.resetDays}
      />

      <NotificationTestDebug countdown={countdown} /> {/* [TEMP NOTIFY DEBUG] */}

      <InstallModal onSubscriptionChange={setPushSubscribed} />
    </main>
  );
}
