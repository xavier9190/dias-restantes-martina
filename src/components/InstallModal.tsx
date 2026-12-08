import { useEffect, useState } from 'react';
import { VAPID_PUBLIC_KEY } from '../config';
import {
  getNotificationPermission,
  isIosDevice,
  isPushSupported,
  isStandaloneMode,
  subscribeToPush,
} from '../lib/push';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt: () => Promise<void>;
}

const INSTALL_SEEN_KEY = 'martina:installPromptSeen';
const NOTIFY_SEEN_KEY = 'martina:notifyPromptSeen';

function readFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeFlag(key: string): void {
  try {
    window.localStorage.setItem(key, '1');
  } catch {
    // Ignora falhas de storage em navegação privada
  }
}

interface InstallModalProps {
  onSubscriptionChange?: (subscribed: boolean) => void;
}

type ModalStep = 'install' | 'notify' | 'denied' | 'success';

export function InstallModal({ onSubscriptionChange }: InstallModalProps) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ModalStep>('install');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const ios = isIosDevice();
  const standalone = isStandaloneMode();

  useEffect(() => {
    const permission = getNotificationPermission();

    if (standalone) {
      if (
        isPushSupported() &&
        permission === 'default' &&
        !readFlag(NOTIFY_SEEN_KEY)
      ) {
        setStep('notify');
        setIsOpen(true);
      }
    } else if (!readFlag(INSTALL_SEEN_KEY)) {
      setStep('install');
      setIsOpen(true);
    }

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      writeFlag(INSTALL_SEEN_KEY);
      if (isPushSupported() && getNotificationPermission() === 'default') {
        setStep('notify');
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [standalone]);

  const dismissModal = () => {
    writeFlag(INSTALL_SEEN_KEY);
    if (step === 'notify' || step === 'denied') {
      writeFlag(NOTIFY_SEEN_KEY);
    }
    setIsOpen(false);
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      writeFlag(INSTALL_SEEN_KEY);
      if (isPushSupported() && getNotificationPermission() === 'default') {
        setStep('notify');
      } else {
        setIsOpen(false);
      }
      return;
    }

    setBusy(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      writeFlag(INSTALL_SEEN_KEY);
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
        if (isPushSupported() && getNotificationPermission() === 'default') {
          setStep('notify');
        } else {
          setIsOpen(false);
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleEnableNotifications = async () => {
    setBusy(true);
    setFeedback(null);
    writeFlag(NOTIFY_SEEN_KEY);

    const result = await subscribeToPush(VAPID_PUBLIC_KEY);
    setBusy(false);

    if (result.ok) {
      onSubscriptionChange?.(true);
      setStep('success');
      return;
    }

    if (result.reason === 'denied') {
      setStep('denied');
      return;
    }

    if (result.reason === 'missing-vapid' || result.reason === 'unsupported') {
      setFeedback(
        'As notificações não estão disponíveis neste navegador ou ambiente.'
      );
      return;
    }

    if (result.reason === 'network-error') {
      setFeedback(
        'Não foi possível salvar seu aviso agora. Você pode tentar novamente no sininho.'
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="martina-modal-title"
      className="fixed inset-0 z-40 flex items-end justify-center bg-slate-900/35 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-[2px]"
    >
      <div className="w-full max-w-md rounded-3xl border-2 border-white/80 bg-gradient-to-b from-[#FDF2F8] to-[#FCE7F3] p-5 text-slate-800 shadow-2xl">
        {/* Mini mascotes decorativos */}
        <div className="mb-3 flex items-center justify-center gap-3">
          <img
            src="/cavalo.png"
            alt=""
            className="h-11 w-11 object-contain drop-shadow-sm"
          />
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-pink-600 shadow-xs">
            Contagem da Martina 💖
          </span>
          <img
            src="/vaquinha.png"
            alt=""
            className="h-11 w-11 scale-135 object-contain drop-shadow-sm"
          />
        </div>

        {step === 'install' && (
          <>
            <h2
              id="martina-modal-title"
              className="text-center text-xl font-bold text-pink-950"
            >
              Acompanhe a chegada da Martina
            </h2>

            {ios ? (
              <div className="mt-3 space-y-2.5 rounded-2xl bg-white/75 p-3.5 text-sm text-slate-700">
                <p className="font-semibold text-pink-800">
                  Como instalar no iPhone / iPad:
                </p>
                <ol className="space-y-1.5 text-[13px] leading-snug">
                  <li>
                    1. Toque no botão <strong>Compartilhar</strong> (quadrado com
                    seta para cima) no Safari.
                  </li>
                  <li>
                    2. Escolha{' '}
                    <strong>&ldquo;Adicionar à Tela de Início&rdquo;</strong>.
                  </li>
                  <li>
                    3. Toque em <strong>Adicionar</strong> no canto superior.
                  </li>
                </ol>
                <p className="rounded-xl bg-pink-100/80 px-2.5 py-2 text-xs text-pink-900">
                  💡 Os avisos diários no iPhone só funcionam depois de instalar e
                  abrir o app pelo ícone na Tela de Início. Para postar foto ou
                  mini vídeo no Instagram, toque no ícone 📤 no canto superior
                  direito.
                </p>
              </div>
            ) : (
              <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
                Instale o app na tela inicial para acompanhar offline, receber
                avisos diários e usar o botão no canto superior direito para
                postar foto ou mini vídeo da contagem no Instagram.
              </p>
            )}

            <div className="mt-4 flex flex-col gap-2">
              {!ios && deferredPrompt ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleInstallClick}
                  className="w-full rounded-2xl bg-pink-700 px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-pink-800 active:scale-[0.98] disabled:opacity-60"
                >
                  {busy ? 'Abrindo instalador...' : 'Instalar app'}
                </button>
              ) : !ios && isPushSupported() && getNotificationPermission() === 'default' ? (
                <button
                  type="button"
                  onClick={() => {
                    writeFlag(INSTALL_SEEN_KEY);
                    setStep('notify');
                  }}
                  className="w-full rounded-2xl bg-pink-700 px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-pink-800 active:scale-[0.98]"
                >
                  Ativar avisos diários
                </button>
              ) : null}

              <button
                type="button"
                onClick={dismissModal}
                className="w-full rounded-2xl bg-white/75 px-4 py-2.5 text-sm font-semibold text-pink-900 transition hover:bg-white"
              >
                {ios ? 'Entendi, fechar' : 'Agora não'}
              </button>
            </div>
          </>
        )}

        {step === 'notify' && (
          <>
            <h2
              id="martina-modal-title"
              className="text-center text-xl font-bold text-pink-950"
            >
              Quer receber avisos?
            </h2>
            <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
              Enviamos um lembrete carinhoso todo dia ao meio-dia e um aviso
              especial às 6h no dia 14/12.
            </p>
            {feedback && (
              <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
                {feedback}
              </p>
            )}
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={handleEnableNotifications}
                className="w-full rounded-2xl bg-pink-700 px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-pink-800 active:scale-[0.98] disabled:opacity-60"
              >
                {busy ? 'Ativando...' : 'Ativar avisos'}
              </button>
              <button
                type="button"
                onClick={dismissModal}
                className="w-full rounded-2xl bg-white/75 px-4 py-2.5 text-sm font-semibold text-pink-900 transition hover:bg-white"
              >
                Agora não
              </button>
            </div>
          </>
        )}

        {step === 'denied' && (
          <>
            <h2
              id="martina-modal-title"
              className="text-center text-xl font-bold text-pink-950"
            >
              Avisos bloqueados no aparelho
            </h2>
            <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
              Sem problemas! Se mudar de ideia, libere as notificações nas
              configurações do navegador e toque no sininho no canto superior
              esquerdo.
            </p>
            <button
              type="button"
              onClick={dismissModal}
              className="mt-4 w-full rounded-2xl bg-pink-700 px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-pink-800"
            >
              Tudo bem
            </button>
          </>
        )}

        {step === 'success' && (
          <>
            <h2
              id="martina-modal-title"
              className="text-center text-xl font-bold text-pink-950"
            >
              Avisos ativados! 🎉
            </h2>
            <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
              Prontinho! Você receberá a contagem todo dia ao meio-dia e a
              novidade no grande dia da Martina.
            </p>
            <button
              type="button"
              onClick={dismissModal}
              className="mt-4 w-full rounded-2xl bg-pink-700 px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-pink-800"
            >
              Ver contagem
            </button>
          </>
        )}
      </div>
    </div>
  );
}
