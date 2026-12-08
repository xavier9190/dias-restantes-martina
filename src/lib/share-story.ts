import { getCountdown, type CountdownResult } from './countdown';
import type { ThemeMode } from './theme';

export interface StoryRenderOptions {
  targetDateIso: string;
  getNow: () => Date;
  theme: ThemeMode;
}

const IMAGE_CACHE = new Map<string, HTMLImageElement>();

function loadImage(src: string): Promise<HTMLImageElement> {
  const cached = IMAGE_CACHE.get(src);
  if (cached && cached.complete && cached.naturalWidth > 0) {
    return Promise.resolve(cached);
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      IMAGE_CACHE.set(src, img);
      resolve(img);
    };
    img.onerror = () => reject(new Error(`Falha ao carregar ${src}`));
    img.src = src;
  });
}

function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  alpha = 0.94
) {
  const s = w / 220;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(26, 84);
  ctx.lineTo(194, 84);
  ctx.bezierCurveTo(207.2, 84, 216, 74.6, 216, 63.2);
  ctx.bezierCurveTo(216, 52.8, 208, 44.2, 197.4, 42.8);
  ctx.bezierCurveTo(194.8, 24.4, 179.2, 10.4, 160.2, 10.4);
  ctx.bezierCurveTo(150.2, 10.4, 141.1, 14.3, 134.4, 20.8);
  ctx.bezierCurveTo(127.6, 9.8, 115.4, 2.4, 101.4, 2.4);
  ctx.bezierCurveTo(80.1, 2.4, 62.8, 19.3, 62.2, 40.3);
  ctx.bezierCurveTo(59.8, 39.7, 57.3, 39.4, 54.7, 39.4);
  ctx.bezierCurveTo(37.6, 39.4, 23.8, 53.1, 23.4, 70.1);
  ctx.bezierCurveTo(14.8, 71.2, 8, 76.2, 8, 81.2);
  ctx.bezierCurveTo(8, 82.9, 16.2, 84, 26, 84);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  alpha = 0.78
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  alpha = 0.65
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 24, size / 24);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-12, -2, -11, -11, -4.5, -11);
  ctx.bezierCurveTo(-1.5, -11, 0, -8.5, 0, -7);
  ctx.bezierCurveTo(0, -8.5, 1.5, -11, 4.5, -11);
  ctx.bezierCurveTo(11, -11, 12, -2, 0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMiniPartyHat(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rotRad: number,
  s: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotRad);
  ctx.scale(s, s);
  ctx.fillStyle = '#FBCFE8';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-4.5, 0);
  ctx.lineTo(0, -12.5);
  ctx.lineTo(4.5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FEF08A';
  ctx.beginPath();
  ctx.arc(0, -13.5, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawMiniHerd(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isParty: boolean
) {
  const animals: Array<{
    kind: 'cow' | 'horse' | 'sheep';
    rx: number;
    ry: number;
    flip?: boolean;
  }> = [
    { kind: 'cow', rx: 0.18, ry: 0.785 },
    { kind: 'cow', rx: 0.32, ry: 0.755 },
    { kind: 'horse', rx: 0.45, ry: 0.735 },
    { kind: 'cow', rx: 0.56, ry: 0.748, flip: true },
    { kind: 'horse', rx: 0.69, ry: 0.735 },
    { kind: 'cow', rx: 0.83, ry: 0.785, flip: true },
    { kind: 'sheep', rx: 0.27, ry: 0.815 },
    { kind: 'horse', rx: 0.39, ry: 0.81 },
    { kind: 'sheep', rx: 0.5, ry: 0.785 },
    { kind: 'horse', rx: 0.62, ry: 0.808 },
    { kind: 'sheep', rx: 0.74, ry: 0.815, flip: true },
  ];

  const baseScale = w / 420;

  for (const a of animals) {
    ctx.save();
    ctx.translate(a.rx * w, a.ry * h);
    ctx.scale((a.flip ? -1 : 1) * baseScale * 0.9, baseScale * 0.9);

    // Sombra no gramado
    ctx.fillStyle = 'rgba(22, 101, 52, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 13, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    if (a.kind === 'cow') {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(-2, 2, 11, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(-6, 1, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(9, -3, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FDA4AF';
      ctx.beginPath();
      ctx.ellipse(9.5, 0.5, 4.4, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(7.5, -4, 1.1, 0, Math.PI * 2);
      ctx.arc(11, -3.8, 1.1, 0, Math.PI * 2);
      ctx.fill();

      if (isParty) drawMiniPartyHat(ctx, 9, -9, 0.16, 1);
    } else if (a.kind === 'horse') {
      ctx.fillStyle = '#D97706';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(-9, -2, 20, 9, 4);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-12, -12, 9.5, 8.5, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#991B1B';
      ctx.beginPath();
      ctx.arc(12, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-7.5, -8.5, 1.1, 0, Math.PI * 2);
      ctx.fill();

      if (isParty) drawMiniPartyHat(ctx, -7.5, -12, -0.15, 1);
    } else {
      ctx.fillStyle = '#FFFDF9';
      ctx.strokeStyle = '#4A332D';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.ellipse(0, 1, 12, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFEDD5';
      ctx.beginPath();
      ctx.ellipse(-2, -3.5, 6, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#291D19';
      ctx.beginPath();
      ctx.arc(-4, -4, 1.1, 0, Math.PI * 2);
      ctx.arc(0.3, -4, 1.1, 0, Math.PI * 2);
      ctx.fill();

      if (isParty) drawMiniPartyHat(ctx, 0.5, -11, 0.18, 1);
    }
    ctx.restore();
  }
}

function drawFence(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const fenceTop = h * 0.865;
  const fenceH = h - fenceTop;
  const picketCount = 8;
  const step = w / picketCount;

  ctx.save();
  ctx.lineWidth = Math.max(2, w * 0.004);
  ctx.strokeStyle = '#422006';

  // Duas travessas horizontais
  ctx.fillStyle = '#854D0E';
  ctx.fillRect(-4, fenceTop + fenceH * 0.32, w + 8, fenceH * 0.12);
  ctx.strokeRect(-4, fenceTop + fenceH * 0.32, w + 8, fenceH * 0.12);
  ctx.fillRect(-4, fenceTop + fenceH * 0.68, w + 8, fenceH * 0.12);
  ctx.strokeRect(-4, fenceTop + fenceH * 0.68, w + 8, fenceH * 0.12);

  // 8 estacas verticais com ponta triangular
  for (let i = 0; i < picketCount; i++) {
    const px = i * step + step * 0.24;
    const pw = step * 0.52;
    const mid = px + pw / 2;

    ctx.fillStyle = '#A16207';
    ctx.beginPath();
    ctx.moveTo(px, fenceTop + fenceH * 0.17);
    ctx.lineTo(mid, fenceTop + fenceH * 0.03);
    ctx.lineTo(px + pw, fenceTop + fenceH * 0.17);
    ctx.lineTo(px + pw, h + 4);
    ctx.lineTo(px, h + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Pregos
    ctx.fillStyle = '#422006';
    ctx.beginPath();
    ctx.arc(mid, fenceTop + fenceH * 0.38, Math.max(3, w * 0.006), 0, Math.PI * 2);
    ctx.arc(mid, fenceTop + fenceH * 0.74, Math.max(3, w * 0.006), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawStoryFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  elapsedSec: number,
  theme: ThemeMode,
  countdown: CountdownResult,
  images: { horse: HTMLImageElement; sheep: HTMLImageElement; cow: HTMLImageElement }
) {
  const isDay = theme === 'day';
  const isParty = countdown.state === 'today' || countdown.state === 'born';

  // 1. Fundo rosa
  const pinkGrad = ctx.createLinearGradient(0, 0, 0, h);
  pinkGrad.addColorStop(0, '#FBCFE8');
  pinkGrad.addColorStop(0.42, '#FBD6EA');
  pinkGrad.addColorStop(0.7, '#FCE7F3');
  pinkGrad.addColorStop(1, '#FDF2F8');
  ctx.fillStyle = pinkGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Domo Dia / Noite no topo
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.04, w * 0.72, h * 0.34, 0, 0, Math.PI * 2);
  ctx.clip();

  const domeGrad = ctx.createLinearGradient(0, 0, 0, h * 0.38);
  if (isDay) {
    domeGrad.addColorStop(0, '#60A5FA');
    domeGrad.addColorStop(0.55, '#93C5FD');
    domeGrad.addColorStop(0.86, 'rgba(186, 230, 253, 0.7)');
    domeGrad.addColorStop(1, 'rgba(251, 207, 232, 0)');
  } else {
    domeGrad.addColorStop(0, '#0B132B');
    domeGrad.addColorStop(0.58, '#1E293B');
    domeGrad.addColorStop(0.88, 'rgba(59, 66, 110, 0.75)');
    domeGrad.addColorStop(1, 'rgba(251, 207, 232, 0)');
  }
  ctx.fillStyle = domeGrad;
  ctx.fillRect(0, 0, w, h * 0.4);

  if (isDay) {
    // Sol com brilho
    const sx = w / 2;
    const sy = h * 0.055;
    const glow = ctx.createRadialGradient(sx, sy, w * 0.02, sx, sy, w * 0.09);
    glow.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, w * 0.09, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(sx, sy, w * 0.04, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Estrelas e lua crescente
    const stars = [
      [0.1, 0.08],
      [0.18, 0.14],
      [0.26, 0.07],
      [0.34, 0.12],
      [0.67, 0.08],
      [0.76, 0.15],
      [0.85, 0.07],
      [0.91, 0.14],
      [0.15, 0.23],
      [0.83, 0.24],
    ];
    for (let i = 0; i < stars.length; i++) {
      const [rx, ry] = stars[i];
      const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(elapsedSec * 2 + i));
      ctx.fillStyle = i % 2 === 0 ? '#FEF08A' : '#FFFFFF';
      ctx.globalAlpha = twinkle;
      ctx.beginPath();
      ctx.arc(rx * w, ry * h, w * 0.0045, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const mx = w / 2;
    const my = h * 0.055;
    const glow = ctx.createRadialGradient(mx, my, w * 0.01, mx, my, w * 0.08);
    glow.addColorStop(0, 'rgba(254, 240, 138, 0.7)');
    glow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mx, my, w * 0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(mx, my, w * 0.036, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0B132B';
    ctx.beginPath();
    ctx.arc(mx + w * 0.015, my - w * 0.008, w * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 3. Nuvens, corações e sparkles
  drawCloud(ctx, w * 0.74, h * 0.05, w * 0.31, 0.95);
  drawCloud(ctx, -w * 0.04, h * 0.15, w * 0.29, 0.95);
  drawCloud(ctx, w * 0.78, h * 0.34, w * 0.25, 0.95);
  drawCloud(ctx, -w * 0.05, h * 0.61, w * 0.27, 0.95);

  drawHeart(ctx, w * 0.23, h * 0.13, w * 0.028, 0.6);
  drawHeart(ctx, w * 0.54, h * 0.4, w * 0.025, 0.75);
  drawHeart(ctx, w * 0.67, h * 0.43, w * 0.022, 0.72);
  drawSparkle(ctx, w * 0.88, h * 0.18, w * 0.015, 0.8);
  drawSparkle(ctx, w * 0.09, h * 0.39, w * 0.016, 0.8);

  // 4. Contador principal
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.32)';
  ctx.shadowBlur = w * 0.02;
  ctx.shadowOffsetY = h * 0.004;

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const pad3 = (n: number) => String(n).padStart(3, '0');

  if (countdown.state === 'today') {
    ctx.font = `700 ${Math.round(h * 0.043)}px Fredoka, system-ui, sans-serif`;
    ctx.fillText('HOJE DAREMOS OI', w / 2, h * 0.2);
    ctx.fillText('A NOVA INTEGRANTE', w / 2, h * 0.255);
  } else if (countdown.state === 'born') {
    ctx.font = `700 ${Math.round(h * 0.05)}px Fredoka, system-ui, sans-serif`;
    ctx.fillText('Martina chegou! 💖', w / 2, h * 0.22);
  } else {
    const isDaysZero = countdown.days === 0;
    const isHoursZero = isDaysZero && countdown.hours === 0;
    const isMinutesZero = isHoursZero && countdown.minutes === 0;

    const mainNumber = isMinutesZero
      ? String(countdown.seconds)
      : isHoursZero
        ? String(countdown.minutes)
        : isDaysZero
          ? String(countdown.hours)
          : String(countdown.days);

    const unitLabel = isMinutesZero
      ? countdown.seconds === 1
        ? 'segundo para a'
        : 'segundos para a'
      : isHoursZero
        ? countdown.minutes === 1
          ? 'minuto para a'
          : 'minutos para a'
        : isDaysZero
          ? countdown.hours === 1
            ? 'hora para a'
            : 'horas para a'
          : countdown.days === 1
            ? 'dia para a'
            : 'dias para a';

    const subText = isMinutesZero
      ? `.${pad3(countdown.milliseconds)}ms`
      : isHoursZero
        ? `e ${pad2(countdown.seconds)}s .${pad3(countdown.milliseconds)}`
        : isDaysZero
          ? `e ${pad2(countdown.minutes)}m ${pad2(countdown.seconds)}s .${pad3(
              countdown.milliseconds
            )}`
          : `e ${countdown.hours}h ${pad2(countdown.minutes)}m ${pad2(
              countdown.seconds
            )}s .${pad3(countdown.milliseconds)}`;

    ctx.font = `700 ${Math.round(h * 0.14)}px Fredoka, system-ui, sans-serif`;
    ctx.fillText(mainNumber, w / 2, h * 0.235);

    ctx.font = `700 ${Math.round(h * 0.04)}px Fredoka, system-ui, sans-serif`;
    ctx.fillText(unitLabel, w / 2, h * 0.295);
    ctx.fillText('Martina nascer', w / 2, h * 0.342);

    ctx.font = `600 ${Math.round(h * 0.022)}px Fredoka, system-ui, sans-serif`;
    ctx.fillText(subText, w / 2, h * 0.378);
  }
  ctx.restore();

  // 5. Os 3 mascotes flutuantes
  const drawMascot = (
    img: HTMLImageElement,
    cx: number,
    cy: number,
    boxSize: number,
    periodSec: number,
    phaseOffset: number
  ) => {
    const t = ((elapsedSec + phaseOffset) / periodSec) * Math.PI * 2;
    const dy = -Math.sin(t) * (h * 0.008);
    const rot = Math.cos(t) * 0.045;

    const ratio = Math.min(boxSize / img.naturalWidth, boxSize / img.naturalHeight);
    const dw = img.naturalWidth * ratio;
    const dh = img.naturalHeight * ratio;

    ctx.save();
    ctx.translate(cx, cy + dy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(15, 23, 42, 0.18)';
    ctx.shadowBlur = w * 0.022;
    ctx.shadowOffsetY = h * 0.006;
    ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  };

  drawMascot(images.horse, w * 0.19, h * 0.53, w * 0.33, 4.2, 0);
  drawMascot(images.cow, w * 0.81, h * 0.54, isParty ? w * 0.34 : w * 0.42, 5.1, 1.7);
  drawMascot(images.sheep, w * 0.5, h * 0.57, w * 0.35, 4.7, 0.9);

  // 6. Morro verde curvo + rebanho
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 1.08, w * 0.74, h * 0.372, 0, 0, Math.PI * 2);
  const hillGrad = ctx.createRadialGradient(
    w / 2,
    h * 0.78,
    w * 0.05,
    w / 2,
    h * 0.86,
    w * 0.65
  );
  hillGrad.addColorStop(0, '#9AE66E');
  hillGrad.addColorStop(0.45, '#86EFAC');
  hillGrad.addColorStop(1, '#4ADE80');
  ctx.fillStyle = hillGrad;
  ctx.fill();
  ctx.lineWidth = Math.max(4, w * 0.006);
  ctx.strokeStyle = '#BBF7D0';
  ctx.stroke();
  ctx.restore();

  drawMiniHerd(ctx, w, h, isParty);

  // 7. Cerca de madeira
  drawFence(ctx, w, h);

  // 8. Confetes animados no dia da festa
  if (isParty) {
    const colors = ['#F472B6', '#FDE047', '#60A5FA', '#4ADE80', '#C084FC', '#FB7185'];
    for (let i = 0; i < 22; i++) {
      const px = ((i * 47 + 19) % 94 + 3) * (w / 100);
      const speed = 0.16 + (i % 5) * 0.04;
      const py = (((elapsedSec * speed + i * 0.13) % 1.05) - 0.05) * h;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(elapsedSec * 2.5 + i);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(-w * 0.008, -w * 0.012, w * 0.016, w * 0.024);
      ctx.restore();
    }
  }

  // 9. Selo discreto no rodapé para Story
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
  const pillW = w * 0.44;
  const pillH = h * 0.026;
  ctx.beginPath();
  ctx.roundRect((w - pillW) / 2, h * 0.958, pillW, pillH, pillH / 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(h * 0.0145)}px Fredoka, system-ui, sans-serif`;
  ctx.fillText('martina-baby.vercel.app 💖', w / 2, h * 0.958 + pillH / 2);
  ctx.restore();
}

async function loadSceneImages(isParty: boolean) {
  const suffix = isParty ? '-festa' : '';
  const [horse, sheep, cow] = await Promise.all([
    loadImage(`/cavalo${suffix}.png`),
    loadImage(`/ovelha${suffix}.png`),
    loadImage(`/vaquinha${suffix}.png`),
  ]);
  return { horse, sheep, cow };
}

export async function captureStoryPhoto(
  options: StoryRenderOptions
): Promise<File> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const now = options.getNow();
  const countdown = getCountdown(now, options.targetDateIso);
  const isParty = countdown.state === 'today' || countdown.state === 'born';
  const images = await loadSceneImages(isParty);

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponível');

  drawStoryFrame(ctx, canvas.width, canvas.height, 0.7, options.theme, countdown, images);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Falha ao gerar PNG'))),
      'image/png'
    );
  });

  return new File([blob], 'martina-story.png', { type: 'image/png' });
}

function pickSupportedVideoMimeType(): string | null {
  if (typeof MediaRecorder === 'undefined') return null;
  const candidates = [
    'video/mp4;codecs=avc1',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return null;
}

export async function recordStoryVideo(
  options: StoryRenderOptions,
  onProgress?: (percent: number) => void,
  durationMs = 5000
): Promise<{ file: File; isMp4: boolean }> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const initialCountdown = getCountdown(options.getNow(), options.targetDateIso);
  const isParty =
    initialCountdown.state === 'today' || initialCountdown.state === 'born';
  const images = await loadSceneImages(isParty);

  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');
  if (!ctx || typeof canvas.captureStream !== 'function') {
    throw new Error('Gravação de vídeo não suportada neste navegador.');
  }

  const mimeType = pickSupportedVideoMimeType();
  if (!mimeType) {
    throw new Error('MediaRecorder não suportado neste navegador.');
  }

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 3_500_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size > 0) {
      chunks.push(event.data);
    }
  };

  const stopPromise = new Promise<Blob>((resolve) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: mimeType }));
    };
  });

  const startTime = performance.now();
  recorder.start(250);

  await new Promise<void>((resolve) => {
    const tick = (nowPerf: number) => {
      const elapsedMs = nowPerf - startTime;
      const countdown = getCountdown(options.getNow(), options.targetDateIso);
      drawStoryFrame(
        ctx,
        canvas.width,
        canvas.height,
        elapsedMs / 1000,
        options.theme,
        countdown,
        images
      );
      onProgress?.(Math.min(100, Math.round((elapsedMs / durationMs) * 100)));

      if (elapsedMs >= durationMs) {
        recorder.stop();
        stream.getTracks().forEach((t) => t.stop());
        resolve();
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const blob = await stopPromise;
  const isMp4 = mimeType.includes('mp4');
  const file = new File(
    [blob],
    isMp4 ? 'martina-story.mp4' : 'martina-story.webm',
    { type: mimeType }
  );

  return { file, isMp4 };
}

export async function shareOrDownloadFile(
  file: File,
  title = 'Contagem da Martina 💖'
): Promise<'shared' | 'downloaded'> {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    navigator.canShare?.({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'shared';
      }
    }
  }

  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloaded';
}
