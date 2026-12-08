import { useEffect, useState } from 'react';
import type { CountdownResult } from '../lib/countdown';
import { isIosDevice } from '../lib/push';
import type { ThemeMode } from '../lib/theme';
import { WidgetCard, type WidgetSize } from './WidgetCard';

interface WidgetPageProps {
  countdown: CountdownResult;
  theme: ThemeMode;
}

const BASE_ORIGIN =
  typeof window !== 'undefined' && window.location.origin.startsWith('http')
    ? window.location.origin
    : 'https://martina-baby.vercel.app';

function buildScriptableCode(origin: string): string {
  return `// Widget da Martina - Scriptable (iOS)
const family = config.widgetFamily || "medium";
const size = family === "small" ? "small" : "medium";
const imgUrl = "${origin}/api/widget-image?size=" + size + "&t=" + Math.floor(Date.now() / 60000);
const img = await new Request(imgUrl).loadImage();
const w = new ListWidget();
w.backgroundImage = img;
w.url = "${origin}";
w.refreshAfterDate = new Date(Date.now() + 5 * 60 * 1000);
if (config.runsInWidget) Script.setWidget(w);
else await (size === "small" ? w.presentSmall() : w.presentMedium());
Script.complete();`;
}

function CopyButton({
  value,
  label,
  onAfterCopy,
  className = '',
}: {
  value: string;
  label: string;
  onAfterCopy?: () => void;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onAfterCopy?.();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onAfterCopy?.();
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`shrink-0 rounded-xl bg-pink-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-pink-800 active:scale-95 ${className}`}
    >
      {copied ? 'Copiado! ✓' : label}
    </button>
  );
}

export function WidgetPage({ countdown, theme }: WidgetPageProps) {
  const params =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const isEmbed = params.get('embed') === '1';
  const paramSize = params.get('size');

  const [embedSize, setEmbedSize] = useState<WidgetSize>(() => {
    if (paramSize === 'small' || paramSize === 'medium') return paramSize;
    if (
      typeof window !== 'undefined' &&
      window.innerWidth / Math.max(1, window.innerHeight) < 1.35
    ) {
      return 'small';
    }
    return 'medium';
  });

  const [previewSize, setPreviewSize] = useState<WidgetSize>('medium');
  const [platform, setPlatform] = useState<'ios' | 'android'>(() =>
    isIosDevice() ? 'ios' : 'android'
  );

  useEffect(() => {
    if (!isEmbed || paramSize === 'small' || paramSize === 'medium') return;
    const onResize = () => {
      setEmbedSize(
        window.innerWidth / Math.max(1, window.innerHeight) < 1.35
          ? 'small'
          : 'medium'
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isEmbed, paramSize]);

  if (isEmbed) {
    return (
      <main className="h-[100dvh] w-full overflow-hidden">
        <WidgetCard
          countdown={countdown}
          theme={theme}
          size={embedSize}
          className="h-full w-full"
        />
      </main>
    );
  }

  const embedUrl = `${BASE_ORIGIN}/widget?embed=1&size=${previewSize}`;
  const imageUrl = `${BASE_ORIGIN}/api/widget-image?size=${previewSize}`;
  const jsonUrl = `${BASE_ORIGIN}/api/widget`;
  const scriptableCode = buildScriptableCode(BASE_ORIGIN);

  const handleCopyAndOpenScriptable = async () => {
    try {
      await navigator.clipboard.writeText(scriptableCode);
    } catch {
      // Ignora caso clipboard esteja bloqueado
    }
    window.location.href = 'scriptable://';
  };

  return (
    <main className="h-[100dvh] w-full overflow-y-auto bg-gradient-to-b from-[#FDF2F8] via-[#FCE7F3] to-[#FBCFE8] px-4 py-5 text-slate-800">
      <div className="mx-auto max-w-md space-y-4 pb-8">
        <header className="flex items-center justify-between">
          <a
            href="/"
            className="rounded-full border border-pink-200 bg-white/85 px-3.5 py-1.5 text-sm font-bold text-pink-900 shadow-xs transition hover:bg-white"
          >
            ← Voltar
          </a>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-pink-800">
            {theme === 'day' ? 'Dia ☀️' : 'Noite 🌙'}
          </span>
        </header>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-pink-950">
            Widget da Martina 💖
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Coloque a contagem na tela inicial em 2 passos rápidos.
          </p>
        </div>

        {/* Preview ao vivo */}
        <section className="rounded-3xl border-2 border-white/85 bg-white/65 p-4 shadow-md backdrop-blur-sm">
          <div className="mb-3 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewSize('small')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                previewSize === 'small'
                  ? 'bg-pink-700 text-white shadow-xs'
                  : 'bg-white text-pink-900 hover:bg-pink-50'
              }`}
            >
              Quadrado (2×2)
            </button>
            <button
              type="button"
              onClick={() => setPreviewSize('medium')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                previewSize === 'medium'
                  ? 'bg-pink-700 text-white shadow-xs'
                  : 'bg-white text-pink-900 hover:bg-pink-50'
              }`}
            >
              Retangular (4×2)
            </button>
          </div>

          <div className="flex justify-center">
            <WidgetCard
              countdown={countdown}
              theme={theme}
              size={previewSize}
              className={
                previewSize === 'small'
                  ? 'aspect-square w-60 rounded-[28px] border-2 border-white shadow-lg'
                  : 'aspect-[2/1] w-full max-w-[360px] rounded-[28px] border-2 border-white shadow-lg'
              }
            />
          </div>
        </section>

        {/* Modo Fácil (detecta iPhone ou Android automaticamente) */}
        <section className="rounded-3xl border-2 border-white/85 bg-white/80 p-4 shadow-md">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-pink-900">
              Seu celular
            </span>
            <div className="flex rounded-full bg-pink-100 p-1">
              <button
                type="button"
                onClick={() => setPlatform('android')}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  platform === 'android'
                    ? 'bg-pink-700 text-white shadow-xs'
                    : 'text-pink-900'
                }`}
              >
                Android
              </button>
              <button
                type="button"
                onClick={() => setPlatform('ios')}
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  platform === 'ios'
                    ? 'bg-pink-700 text-white shadow-xs'
                    : 'text-pink-900'
                }`}
              >
                iPhone (iOS)
              </button>
            </div>
          </div>

          {platform === 'ios' ? (
            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-1 gap-2">
                <a
                  href="https://apps.apple.com/app/scriptable/id1405459188"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-pink-50 px-3.5 py-2.5 font-bold text-pink-950 transition hover:bg-pink-100"
                >
                  <span>1. Baixar Scriptable (grátis)</span>
                  <span className="text-pink-700">App Store ↗</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAndOpenScriptable}
                  className="w-full rounded-2xl bg-pink-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-800 active:scale-[0.98]"
                >
                  2. Copiar e Abrir Scriptable ✨
                </button>
              </div>

              <p className="rounded-2xl bg-white/90 p-3 leading-relaxed text-slate-600">
                Depois: toque em <strong>+</strong> → cole → dê o nome{' '}
                <strong>Martina</strong>. Na Tela de Início do iPhone, segure o
                fundo → <strong>+</strong> → <strong>Scriptable</strong> e
                escolha <strong>Martina</strong>.
              </p>

              <details className="rounded-2xl bg-white/75 p-3">
                <summary className="cursor-pointer font-semibold text-pink-900">
                  Ver ou copiar código manualmente
                </summary>
                <div className="mt-2 rounded-xl bg-slate-900 p-2.5 text-[11px] text-slate-100">
                  <div className="mb-1.5 flex justify-end">
                    <CopyButton value={scriptableCode} label="Copiar código" />
                  </div>
                  <pre className="max-h-32 overflow-auto whitespace-pre-wrap font-mono">
                    {scriptableCode}
                  </pre>
                </div>
              </details>
            </div>
          ) : (
            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-1 gap-2">
                <a
                  href="https://play.google.com/store/search?q=widgetify%20web%20widget&c=apps"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-pink-50 px-3.5 py-2.5 font-bold text-pink-950 transition hover:bg-pink-100"
                >
                  <span>1. Baixar app Widgetify / Web Widget</span>
                  <span className="text-pink-700">Play Store ↗</span>
                </a>

                <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/95 p-3 shadow-xs">
                  <div>
                    <p className="font-bold text-pink-950">
                      2. Copiar link do widget animado
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Cole este link dentro do app de Web Widget
                    </p>
                  </div>
                  <CopyButton value={embedUrl} label="Copiar" />
                </div>
              </div>

              <details className="rounded-2xl bg-white/75 p-3">
                <summary className="cursor-pointer font-semibold text-pink-900">
                  Modo avançado (KWGT / Imagem / JSON)
                </summary>
                <div className="mt-2.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-white p-2.5">
                    <span className="truncate font-mono text-[11px] text-pink-900">
                      {imageUrl}
                    </span>
                    <CopyButton value={imageUrl} label="Imagem" />
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-white p-2.5">
                    <span className="truncate font-mono text-[11px] text-pink-900">
                      {jsonUrl}
                    </span>
                    <CopyButton value={jsonUrl} label="JSON" />
                  </div>
                </div>
              </details>
            </div>
          )}

          {/* Atalho sem instalar nada */}
          <div className="mt-3 border-t border-pink-100 pt-3 text-center">
            <a
              href={`/widget?embed=1&size=${previewSize}`}
              className="text-xs font-semibold text-pink-800 underline underline-offset-2 hover:text-pink-950"
            >
              Ou abrir só o card compacto (para fixar como atalho)
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
