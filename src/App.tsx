import { useEffect, useState } from 'react';
import { Confetti } from './components/Confetti';
import { Counter } from './components/Counter';
import { Fence } from './components/Fence';
import { Field } from './components/Field';
import { InstallModal } from './components/InstallModal';
import { Mascots } from './components/Mascots';
import { NotificationBell } from './components/NotificationBell';
import { Sky } from './components/Sky';
import { ThemeToggle } from './components/ThemeToggle';
import { TARGET_DATE } from './config';
import { DayStepperDebug, useDayStepperDebug } from './dev/DayStepperDebug'; // [TEMP DEBUG]
import { getCountdown } from './lib/countdown';
import { applyThemeColorMeta, getAutoTheme, type ThemeMode } from './lib/theme';

export default function App() {
  const debugClock = useDayStepperDebug(TARGET_DATE); // [TEMP DEBUG]
  const [countdown, setCountdown] = useState(() =>
    getCountdown(debugClock.getNow(), TARGET_DATE)
  );
  // Ao abrir o app, sempre usa o horário real do dispositivo (sem persistir escolha manual)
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

    refreshCountdown();
    const intervalId = window.setInterval(refreshCountdown, 60_000);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshCountdown();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [debugClock.getNow]);

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden">
      <Sky theme={theme} countdownState={countdown.state} />

      {isParty && <Confetti />}

      <NotificationBell externalSubscribed={pushSubscribed} />
      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((prev) => (prev === 'day' ? 'night' : 'day'))}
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

      <InstallModal onSubscriptionChange={setPushSubscribed} />
    </main>
  );
}
