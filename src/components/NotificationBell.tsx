import { useEffect, useState } from 'react';
import { VAPID_PUBLIC_KEY } from '../config';
import {
  getExistingSubscription,
  getNotificationPermission,
  isIosDevice,
  isPushSupported,
  isStandaloneMode,
  subscribeToPush,
  unsubscribeFromPush,
} from '../lib/push';

interface NotificationBellProps {
  externalSubscribed?: boolean;
}

export function NotificationBell({
  externalSubscribed = false,
}: NotificationBellProps) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const supported = isPushSupported();
  const permission = getNotificationPermission();
  const iosNotInstalled = isIosDevice() && !isStandaloneMode();

  useEffect(() => {
    if (externalSubscribed) {
      setSubscribed(true);
      return;
    }
    void getExistingSubscription().then((sub) => {
      setSubscribed(Boolean(sub));
    });
  }, [externalSubscribed]);

  const handleSubscribe = async () => {
    setBusy(true);
    setStatusMessage(null);
    const result = await subscribeToPush(VAPID_PUBLIC_KEY);
    setBusy(false);

    if (result.ok) {
      setSubscribed(true);
      setStatusMessage('Avisos ativados! Você receberá a contagem todo dia.');
    } else if (result.reason === 'denied') {
      setStatusMessage(
        'As notificações estão bloqueadas. Libere a permissão nas configurações do navegador.'
      );
    } else if (result.reason === 'missing-vapid') {
      setStatusMessage(
        'Chave VAPID ainda não configurada neste ambiente.'
      );
    } else if (result.reason === 'unsupported') {
      setStatusMessage('Este navegador não oferece suporte a notificações push.');
    } else {
      setStatusMessage('Não foi possível ativar agora. Tente novamente em instantes.');
    }
  };

  const handleUnsubscribe = async () => {
    setBusy(true);
    setStatusMessage(null);
    const removed = await unsubscribeFromPush();
    setBusy(false);
    if (removed) {
      setSubscribed(false);
      setStatusMessage('Avisos desativados neste aparelho.');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStatusMessage(null);
          setPanelOpen((prev) => !prev);
        }}
        aria-label={
          subscribed ? 'Gerenciar avisos da Martina' : 'Ativar avisos da Martina'
        }
        title="Avisos da Martina"
        className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white shadow-sm backdrop-blur-md transition hover:bg-white/35 active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0"
          />
        </svg>
        {subscribed && (
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-white/80" />
        )}
      </button>

      {panelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Configurar notificações"
          className="fixed inset-0 z-40 flex items-start justify-start bg-slate-900/25 p-3 pt-[calc(max(0.75rem,env(safe-area-inset-top))+3rem)]"
          onClick={() => setPanelOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border-2 border-white/80 bg-[#FDF2F8] p-4 text-slate-800 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-pink-950">
                Avisos diários 💖
              </h2>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Fechar"
                className="rounded-full px-2 py-0.5 text-sm font-semibold text-slate-500 hover:bg-pink-100"
              >
                ✕
              </button>
            </div>

            {iosNotInstalled ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                No iPhone/iPad, instale o app em{' '}
                <strong>Compartilhar → Adicionar à Tela de Início</strong> e
                abra pelo ícone instalado para ativar os avisos.
              </p>
            ) : !supported ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Seu navegador atual não suporta notificações push, mas você pode
                acompanhar a contagem normalmente por aqui.
              </p>
            ) : permission === 'denied' ? (
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                As notificações estão bloqueadas neste navegador. Para receber os
                avisos, libere a permissão nas configurações do site e tente de
                novo.
              </p>
            ) : (
              <div className="mt-2 space-y-3">
                <p className="text-xs leading-relaxed text-slate-600">
                  {subscribed
                    ? 'Você já está inscrito para receber o aviso diário às 12h e a novidade no dia 14/12.'
                    : 'Receba a contagem todo dia ao meio-dia e um aviso especial às 6h no dia 14/12.'}
                </p>

                {subscribed ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleUnsubscribe}
                    className="w-full rounded-xl bg-white px-3 py-2 text-xs font-semibold text-pink-900 shadow-xs transition hover:bg-pink-50 disabled:opacity-60"
                  >
                    {busy ? 'Desativando...' : 'Desativar avisos'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSubscribe}
                    className="w-full rounded-xl bg-pink-700 px-3 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-pink-800 disabled:opacity-60"
                  >
                    {busy ? 'Ativando...' : 'Ativar avisos'}
                  </button>
                )}
              </div>
            )}

            {statusMessage && (
              <p className="mt-2.5 rounded-xl bg-white/80 px-2.5 py-2 text-xs text-pink-900">
                {statusMessage}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
