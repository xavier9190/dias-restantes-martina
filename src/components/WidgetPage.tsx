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
const imgUrl = "${origin}/api/widget-image?size=" + size + "&t=" + Math.floor(Date.now() / 300000);

const req = new Request(imgUrl);
const img = await req.loadImage();

const widget = new ListWidget();
widget.backgroundImage = img;
widget.url = "${origin}";
widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  if (size === "small") {
    await widget.presentSmall();
  } else {
    await widget.presentMedium();
  }
}
Script.complete();`;
}

function CopyButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback caso clipboard seja bloqueado
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="shrink-0 rounded-xl bg-pink-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-pink-800 active:scale-95"
    >
      {copied ? 'Copiado!' : label}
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
    if (typeof window !== 'undefined' && window.innerWidth / Math.max(1, window.innerHeight) < 1.35) {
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
            Tema atual: {theme === 'day' ? 'Dia ☀️' : 'Noite 🌙'}
          </span>
        </header>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-pink-950">
            Widget da Martina 💖
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Coloque a contagem com os 3 mascotes e o cercado direto na tela
            inicial do celular.
          </p>
        </div>

        {/* Seletor de tamanho + Preview vivo */}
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

        {/* Seletor automático/manual iPhone vs Android */}
        <section className="rounded-3xl border-2 border-white/85 bg-white/75 p-4 shadow-md">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-pink-900">
              Escolha seu celular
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
            <div className="space-y-3 text-sm text-slate-700">
              <p className="text-xs leading-relaxed text-slate-600">
                No iPhone, use o app gratuito <strong>Scriptable</strong> (na App
                Store) para exibir o widget dinâmico atualizado em tempo real:
              </p>
              <ol className="space-y-1.5 text-xs leading-relaxed">
                <li>
                  1. Instale o <strong>Scriptable</strong> e toque em{' '}
                  <strong>+</strong> para criar um novo script.
                </li>
                <li>2. Cole o script abaixo e salve como <strong>Martina</strong>.</li>
                <li>
                  3. Na Tela de Início do iPhone, segure o fundo →{' '}
                  <strong>+</strong> → <strong>Scriptable</strong> (Pequeno ou
                  Médio) e escolha o script <strong>Martina</strong>.
                </li>
              </ol>

              <div className="rounded-2xl bg-slate-900 p-3 text-[11px] text-slate-100">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-semibold text-pink-300">
                    Script para Scriptable
                  </span>
                  <CopyButton value={scriptableCode} label="Copiar script" />
                </div>
                <pre className="max-h-36 overflow-auto whitespace-pre-wrap font-mono leading-relaxed">
                  {scriptableCode}
                </pre>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs text-slate-700">
              <div className="rounded-2xl bg-white/90 p-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-pink-950">
                    Opção 1: Web Widget (animado)
                  </p>
                  <CopyButton value={embedUrl} label="Copiar URL" />
                </div>
                <p className="mt-1 text-slate-600">
                  Use um app como <strong>Web Widget</strong> ou{' '}
                  <strong>Widgetify</strong> (Play Store) e cole a URL abaixo para
                  ter os mascotes flutuando na tela inicial:
                </p>
                <p className="mt-1.5 break-all rounded-lg bg-pink-50 px-2 py-1 font-mono text-[11px] text-pink-900">
                  {embedUrl}
                </p>
              </div>

              <div className="rounded-2xl bg-white/90 p-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-pink-950">
                    Opção 2: Imagem dinâmica / KWGT
                  </p>
                  <CopyButton value={imageUrl} label="Copiar URL" />
                </div>
                <p className="mt-1 text-slate-600">
                  Para apps como <strong>URL Image Widget</strong> ou{' '}
                  <strong>KWGT</strong>, use o link da imagem PNG gerada na hora:
                </p>
                <p className="mt-1.5 break-all rounded-lg bg-pink-50 px-2 py-1 font-mono text-[11px] text-pink-900">
                  {imageUrl}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-pink-100 pt-2">
                  <span className="text-[11px] text-slate-500">
                    JSON em tempo real: {jsonUrl}
                  </span>
                  <CopyButton value={jsonUrl} label="Copiar JSON" />
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
