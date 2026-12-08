import { useState } from 'react';
import {
  captureStoryPhoto,
  recordStoryVideo,
  shareOrDownloadFile,
} from '../lib/share-story';
import type { ThemeMode } from '../lib/theme';

interface ShareButtonProps {
  targetDateIso: string;
  getNow: () => Date;
  theme: ThemeMode;
}

export function ShareButton({
  targetDateIso,
  getNow,
  theme,
}: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [busyMode, setBusyMode] = useState<'photo' | 'video' | null>(null);
  const [progress, setProgress] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handlePhoto = async () => {
    if (busyMode) return;
    setBusyMode('photo');
    setFeedback(null);
    try {
      const file = await captureStoryPhoto({ targetDateIso, getNow, theme });
      const result = await shareOrDownloadFile(file);
      setFeedback(
        result === 'shared'
          ? 'Pronto para postar!'
          : 'Foto salva! Agora é só postar no Instagram.'
      );
    } catch {
      setFeedback('Não foi possível gerar a foto agora.');
    } finally {
      setBusyMode(null);
    }
  };

  const handleVideo = async () => {
    if (busyMode) return;
    setBusyMode('video');
    setProgress(0);
    setFeedback(null);
    try {
      const { file, isMp4 } = await recordStoryVideo(
        { targetDateIso, getNow, theme },
        setProgress,
        5000
      );
      const result = await shareOrDownloadFile(file);
      if (result === 'downloaded') {
        setFeedback(
          isMp4
            ? 'Vídeo salvo! Agora é só postar no Instagram.'
            : 'Vídeo salvo (.webm). Se o Instagram pedir MP4, use a foto.'
        );
      } else {
        setFeedback('Vídeo pronto!');
      }
    } catch {
      setFeedback('Este navegador não suportou gravar o vídeo. Tente a Foto!');
    } finally {
      setBusyMode(null);
      setProgress(0);
    }
  };

  return (
    <>
      {/* Somente o ícone discreto, sem texto */}
      <button
        type="button"
        onClick={() => {
          setFeedback(null);
          setOpen((prev) => !prev);
        }}
        aria-label="Compartilhar foto ou vídeo para Instagram"
        title="Compartilhar"
        className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white shadow-sm backdrop-blur-md transition hover:bg-white/35 active:scale-95"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <polyline points="16 6 12 2 8 6" />
          <line x1="12" y1="2" x2="12" y2="15" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Opções de compartilhamento"
          className="fixed inset-0 z-40 flex items-start justify-end bg-slate-900/25 p-3 pt-[calc(max(0.75rem,env(safe-area-inset-top))+3rem)]"
          onClick={() => !busyMode && setOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border-2 border-white/85 bg-[#FDF2F8] p-4 text-slate-800 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-pink-950">
                Postar no Story 📸
              </h2>
              <button
                type="button"
                disabled={Boolean(busyMode)}
                onClick={() => setOpen(false)}
                aria-label="Fechar"
                className="rounded-full px-2 py-0.5 text-sm font-semibold text-slate-500 hover:bg-pink-100 disabled:opacity-40"
              >
                ✕
              </button>
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Gere uma foto do momento ou um mini vídeo de 5s com o tempo rodando
              no formato do Instagram Stories.
            </p>

            <div className="mt-3 flex flex-col gap-2">
              <button
                type="button"
                disabled={Boolean(busyMode)}
                onClick={() => void handlePhoto()}
                className="w-full rounded-xl bg-pink-700 px-3 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-pink-800 active:scale-[0.98] disabled:opacity-60"
              >
                {busyMode === 'photo'
                  ? 'Gerando foto...'
                  : '📸 Foto do dia (Story)'}
              </button>

              <button
                type="button"
                disabled={Boolean(busyMode)}
                onClick={() => void handleVideo()}
                className="w-full rounded-xl bg-white px-3 py-2.5 text-sm font-bold text-pink-900 shadow-xs transition hover:bg-pink-50 active:scale-[0.98] disabled:opacity-60"
              >
                {busyMode === 'video'
                  ? `Gravando vídeo... ${progress}%`
                  : '🎬 Mini vídeo (5s rodando)'}
              </button>
            </div>

            {feedback && (
              <p className="mt-2.5 rounded-xl bg-white/85 px-2.5 py-2 text-center text-xs font-semibold text-pink-900">
                {feedback}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
