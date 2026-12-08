import { useState } from 'react';
import {
  formatNotificationMessage,
  type CountdownResult,
  type NotificationMode,
} from '../lib/countdown';
import {
  isIosDevice,
  isNotificationSupported,
  isStandaloneMode,
} from '../lib/push';

/**
 * CONTROLE TEMPORÁRIO PARA TESTAR NOTIFICAÇÕES NO APARELHO.
 * Para desativar rapidamente: altere `ENABLE_NOTIFICATION_TEST_DEBUG` para `false`.
 * Para remover definitivamente no futuro:
 * 1) Delete este arquivo (`src/dev/NotificationTestDebug.tsx`).
 * 2) Em `src/App.tsx`, remova as linhas marcadas com `[TEMP NOTIFY DEBUG]`.
 */
export const ENABLE_NOTIFICATION_TEST_DEBUG = false;

interface NotificationTestDebugProps {
  countdown: CountdownResult;
}

async function getActiveRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }

  let reg = await navigator.serviceWorker.getRegistration();
  if (!reg) {
    reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
  }

  if (reg.active) return reg;

  return await Promise.race([
    navigator.serviceWorker.ready,
    new Promise<null>((resolve) => setTimeout(() => resolve(null), 12_000)),
  ]);
}

export function NotificationTestDebug({
  countdown,
}: NotificationTestDebugProps) {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!ENABLE_NOTIFICATION_TEST_DEBUG) {
    return null;
  }

  const triggerTestNotification = async (mode: NotificationMode) => {
    if (busy) return;
    setStatus(null);

    if (isIosDevice() && !isStandaloneMode()) {
      setStatus(
        'No iPhone: Compartilhar → Adicionar à Tela de Início e abra pelo ícone.'
      );
      return;
    }

    if (!isNotificationSupported()) {
      setStatus('Navegador sem suporte a notificações.');
      return;
    }

    setBusy(true);
    try {
      let permission = Notification.permission;
      if (permission === 'default') {
        permission = await Notification.requestPermission();
      }

      if (permission !== 'granted') {
        setStatus('Permissão negada/bloqueada nas configurações do navegador.');
        return;
      }

      const simulatedCountdown: CountdownResult =
        mode === 'today'
          ? {
              state: 'today',
              days: 0,
              hours: 0,
              minutes: 0,
              seconds: 0,
              milliseconds: 0,
            }
          : countdown.state === 'counting'
            ? countdown
            : {
                state: 'counting',
                days: 6,
                hours: 12,
                minutes: 30,
                seconds: 0,
                milliseconds: 0,
              };

      const msg = formatNotificationMessage(simulatedCountdown, mode);
      if (!msg) return;

      setStatus('Preparando Service Worker...');
      const reg = await getActiveRegistration();

      if (reg && 'showNotification' in reg) {
        await reg.showNotification(msg.title, {
          body: msg.body,
          icon: '/icons/icon-192.png',
          badge: '/icons/badge-72.png',
          tag: `martina-test-${mode}-${Date.now()}`,
        });
        setStatus('Notificação enviada! ✓');
        return;
      }

      // Fallback apenas para desktop sem SW (no Android Chrome new Notification() é proibido)
      new Notification(msg.title, {
        body: msg.body,
        icon: '/icons/icon-192.png',
      });
      setStatus('Notificação enviada! ✓');
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'erro desconhecido';
      setStatus(`Não foi possível exibir (${detail}).`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="region"
      aria-label="Teste temporário de notificações"
      className="fixed bottom-[max(0.65rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex w-[min(92vw,360px)] -translate-x-1/2 flex-col items-center gap-1"
    >
      {status && (
        <span className="rounded-2xl bg-slate-900/85 px-3 py-1 text-center text-[11px] font-semibold text-pink-200 shadow-sm backdrop-blur-md">
          {status}
        </span>
      )}
      <div className="flex items-center gap-1.5 rounded-full border border-white/40 bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
        <button
          type="button"
          disabled={busy}
          onClick={() => void triggerTestNotification('daily')}
          className="rounded-full bg-white/15 px-3 py-1 transition hover:bg-white/25 active:scale-95 disabled:opacity-60"
        >
          🔔 Testar 12h
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void triggerTestNotification('today')}
          className="rounded-full bg-pink-600 px-3 py-1 transition hover:bg-pink-500 active:scale-95 disabled:opacity-60"
        >
          🎉 Testar dia 14
        </button>
      </div>
    </div>
  );
}
