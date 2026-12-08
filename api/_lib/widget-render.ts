import path from 'node:path';
import sharp from 'sharp';
import {
  DEFAULT_TARGET_DATE,
  getCountdown,
  TIMEZONE,
  type CountdownResult,
} from '../../src/lib/countdown';
import type { ThemeMode } from '../../src/lib/theme';

export type WidgetSize = 'small' | 'medium';

const ASSETS_DIR = path.resolve(process.cwd(), 'api', '_assets');

const recifeHourFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIMEZONE,
  hour: '2-digit',
  hour12: false,
});

export function getRecifeTheme(now: Date = new Date()): ThemeMode {
  const hour = Number(recifeHourFormatter.format(now));
  return hour >= 6 && hour < 18 ? 'day' : 'night';
}

export function getWidgetState(
  now: Date = new Date(),
  targetDateIso: string = process.env.TARGET_DATE?.trim() || DEFAULT_TARGET_DATE
) {
  const countdown = getCountdown(now, targetDateIso);
  const theme = getRecifeTheme(now);

  let headline: string;
  let subtitle: string;

  if (countdown.state === 'today') {
    headline = 'HOJE DAREMOS OI A NOVA INTEGRANTE';
    subtitle = 'Martina nasce hoje!';
  } else if (countdown.state === 'born') {
    headline = 'Martina chegou! 💖';
    subtitle = 'Bem-vinda ao mundo!';
  } else if (countdown.days === 0 && countdown.hours === 0) {
    headline =
      countdown.minutes <= 1
        ? 'Falta só 1 minuto'
        : `Faltam ${countdown.minutes} minutos`;
    subtitle = 'para a Martina nascer';
  } else if (countdown.days === 0) {
    headline =
      countdown.hours <= 1
        ? 'Falta só 1 hora'
        : `Faltam ${countdown.hours} horas`;
    subtitle = `e ${countdown.minutes} ${
      countdown.minutes === 1 ? 'minuto' : 'minutos'
    } para a Martina nascer`;
  } else {
    const dayLabel = countdown.days === 1 ? 'dia' : 'dias';
    headline = `${countdown.days} ${dayLabel} para a Martina nascer`;
    subtitle = `e ${countdown.hours}h ${String(countdown.minutes).padStart(2, '0')}min`;
  }

  return { countdown, theme, headline, subtitle, targetDate: targetDateIso };
}

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function cloudPath(x: number, y: number, scale: number): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M26 84H194C207.2 84 216 74.6 216 63.2C216 52.8 208 44.2 197.4 42.8C194.8 24.4 179.2 10.4 160.2 10.4C150.2 10.4 141.1 14.3 134.4 20.8C127.6 9.8 115.4 2.4 101.4 2.4C80.1 2.4 62.8 19.3 62.2 40.3C59.8 39.7 57.3 39.4 54.7 39.4C37.6 39.4 23.8 53.1 23.4 70.1C14.8 71.2 8 76.2 8 81.2C8 82.9 16.2 84 26 84Z" fill="#FFFFFF" opacity="0.93"/>
  </g>`;
}

function partyHatSvg(x: number, y: number, rot: number): string {
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M-4.3 0 L0 -12 L4.3 0 Z" fill="#FBCFE8" stroke="#1E293B" stroke-width="1"/>
    <path d="M-3 -3 L3 -3 L2 -6 L-2 -6 Z" fill="#FDE68A"/>
    <path d="M-1.8 -6.8 L1.8 -6.8 L0.8 -9.5 L-0.8 -9.5 Z" fill="#BAE6FD"/>
    <circle cx="0" cy="-13" r="2.1" fill="#FEF08A" stroke="#1E293B" stroke-width="0.9"/>
  </g>`;
}

function miniAnimalSvg(
  kind: 'cow' | 'horse' | 'sheep',
  x: number,
  y: number,
  scale: number,
  flip: boolean,
  isParty: boolean
): string {
  const tr = flip
    ? `translate(${x} ${y}) scale(${-scale} ${scale})`
    : `translate(${x} ${y}) scale(${scale})`;

  if (kind === 'cow') {
    return `<g transform="${tr}">
      <ellipse cx="0" cy="14" rx="15" ry="3.5" fill="#166534" opacity="0.22"/>
      <rect x="-10" y="6" width="4" height="8" rx="1.5" fill="#FFF" stroke="#1E293B" stroke-width="1.2"/>
      <rect x="4" y="6" width="4" height="8" rx="1.5" fill="#FFF" stroke="#1E293B" stroke-width="1.2"/>
      <ellipse cx="-2" cy="2" rx="12" ry="7.5" fill="#FFF" stroke="#1E293B" stroke-width="1.3"/>
      <path d="M-9 -2 Q-4 -4 -3 0 Q-6 3 -10 1 Z" fill="#334155"/>
      <circle cx="9.5" cy="-3" r="6.2" fill="#FFF" stroke="#1E293B" stroke-width="1.3"/>
      <circle cx="7.6" cy="-4" r="1.1" fill="#0F172A"/>
      <circle cx="11.4" cy="-3.8" r="1.1" fill="#0F172A"/>
      <ellipse cx="10" cy="0.4" rx="4.5" ry="3" fill="#FDA4AF" stroke="#1E293B" stroke-width="1.1"/>
      ${isParty ? partyHatSvg(9.5, -9, 10) : ''}
    </g>`;
  }

  if (kind === 'horse') {
    return `<g transform="${tr}">
      <ellipse cx="0" cy="14" rx="13" ry="3.2" fill="#166534" opacity="0.22"/>
      <path d="M10 -1 Q17 -4 15 4 Q12 4 10 1 Z" fill="#991B1B" stroke="#1E293B" stroke-width="1.1"/>
      <rect x="-8" y="6" width="3.5" height="8" rx="1.4" fill="#CA8A04" stroke="#1E293B" stroke-width="1.15"/>
      <rect x="5" y="6" width="3.5" height="8" rx="1.4" fill="#CA8A04" stroke="#1E293B" stroke-width="1.15"/>
      <path d="M-9 -9 L-3 -9 L-3 -1 L10 -1 C12 -1 13 2 11 6.5 L-9 6.5 Z" fill="#D97706" stroke="#1E293B" stroke-width="1.2"/>
      <path d="M-3 -12 Q2 -10 1 -6 Q3 -4 1 -1 L-3 -1 Z" fill="#991B1B" stroke="#1E293B" stroke-width="1.1"/>
      <rect x="-12" y="-12" width="9.5" height="8.5" rx="3" fill="#D97706" stroke="#1E293B" stroke-width="1.2"/>
      <ellipse cx="-12.5" cy="-7.2" rx="3.4" ry="3.2" fill="#FDE2E4" stroke="#1E293B" stroke-width="1.1"/>
      <circle cx="-7.2" cy="-8.6" r="1.2" fill="#0F172A"/>
      ${isParty ? partyHatSvg(-7.5, -11.8, -10) : ''}
    </g>`;
  }

  return `<g transform="${tr}">
    <ellipse cx="0" cy="14" rx="13" ry="3.3" fill="#166534" opacity="0.22"/>
    <rect x="-9" y="6.5" width="3.5" height="7" rx="1.4" fill="#FED7AA" stroke="#4A332D" stroke-width="1.1"/>
    <rect x="4" y="6.5" width="3.5" height="7" rx="1.4" fill="#FED7AA" stroke="#4A332D" stroke-width="1.1"/>
    <path d="M-11 2 C-13 -2 -10 -7 -5 -7 C-2 -9 4 -9 7 -7 C12 -7 14 -2 12 2 C14 6 10 9 5 8 C2 10 -4 10 -7 8 C-12 9 -14 5 -11 2 Z" fill="#FFFDF9" stroke="#4A332D" stroke-width="1.2"/>
    <ellipse cx="-2" cy="-3.5" rx="6.2" ry="5.2" fill="#FFEDD5" stroke="#4A332D" stroke-width="1.15"/>
    <circle cx="-4.2" cy="-4.2" r="1.1" fill="#291D19"/>
    <circle cx="0.2" cy="-4.2" r="1.1" fill="#291D19"/>
    ${isParty ? partyHatSvg(0.6, -11.5, 12) : ''}
  </g>`;
}

function buildBackdropSvg(params: {
  width: number;
  height: number;
  theme: ThemeMode;
  countdown: CountdownResult;
  size: WidgetSize;
}): string {
  const { width, height, theme, countdown, size } = params;
  const isDay = theme === 'day';
  const isParty = countdown.state === 'today' || countdown.state === 'born';
  const isSmall = size === 'small';
  const isDaysZero = countdown.state === 'counting' && countdown.days === 0;
  const isMinutesOnly = isDaysZero && countdown.hours === 0;

  const domeHeight = Math.round(height * 0.42);
  const hillTop = Math.round(height * 0.72);
  const fenceTop = Math.round(height * 0.85);
  const fenceHeight = height - fenceTop;

  const starsSvg = !isDay
    ? [
        [0.08, 0.09, 2.2, '#FEF08A'],
        [0.16, 0.16, 2.6, '#FFFFFF'],
        [0.24, 0.07, 1.8, '#FEF9C3'],
        [0.33, 0.14, 2.1, '#FFFFFF'],
        [0.67, 0.08, 2.2, '#FEF08A'],
        [0.76, 0.16, 2.5, '#FFFFFF'],
        [0.85, 0.07, 2.0, '#FEF9C3'],
        [0.92, 0.15, 2.2, '#FFFFFF'],
      ]
        .map(
          ([rx, ry, r, color]) =>
            `<circle cx="${Math.round(Number(rx) * width)}" cy="${Math.round(
              Number(ry) * height
            )}" r="${r}" fill="${color}" opacity="0.9"/>`
        )
        .join('') +
      `<g stroke="#CBD5E1" stroke-width="1.1" opacity="0.35">
        <line x1="${Math.round(0.08 * width)}" y1="${Math.round(0.09 * height)}" x2="${Math.round(0.16 * width)}" y2="${Math.round(0.16 * height)}"/>
        <line x1="${Math.round(0.16 * width)}" y1="${Math.round(0.16 * height)}" x2="${Math.round(0.24 * width)}" y2="${Math.round(0.07 * height)}"/>
        <line x1="${Math.round(0.67 * width)}" y1="${Math.round(0.08 * height)}" x2="${Math.round(0.76 * width)}" y2="${Math.round(0.16 * height)}"/>
        <line x1="${Math.round(0.76 * width)}" y1="${Math.round(0.16 * height)}" x2="${Math.round(0.85 * width)}" y2="${Math.round(0.07 * height)}"/>
      </g>`
    : '';

  const sunOrMoonSvg = isDay
    ? `<g transform="translate(${width / 2} ${Math.round(height * 0.08)})">
        <circle cx="0" cy="0" r="${isSmall ? 24 : 26}" fill="url(#sunGlow)"/>
        <circle cx="0" cy="0" r="${isSmall ? 12 : 13}" fill="#FDE047"/>
        <circle cx="-3" cy="-3" r="3" fill="#FFFFFF" opacity="0.55"/>
      </g>`
    : `<g transform="translate(${width / 2} ${Math.round(height * 0.08)})">
        <circle cx="0" cy="0" r="${isSmall ? 22 : 24}" fill="url(#moonGlow)"/>
        <path d="M5 -10 C-2 -9 -6 -3 -5 4 C-4 9 1 12 7 11 C3 14 -4 14 -9 9 C-14 4 -14 -4 -8 -9 C-4 -12 1 -12 5 -10 Z" fill="#FEF08A"/>
      </g>`;

  // Counter SVG typography
  let counterSvg = '';
  const textX = isSmall ? width / 2 : Math.round(width * 0.27);
  if (countdown.state === 'today') {
    const fs = isSmall ? 26 : 30;
    counterSvg = `<g filter="url(#txtShadow)" fill="#FFFFFF" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="800" text-anchor="middle">
      <text x="${textX}" y="${Math.round(height * (isSmall ? 0.24 : 0.30))}" font-size="${fs}">HOJE DAREMOS OI</text>
      <text x="${textX}" y="${Math.round(height * (isSmall ? 0.33 : 0.41))}" font-size="${fs}">A NOVA INTEGRANTE</text>
    </g>`;
  } else if (countdown.state === 'born') {
    const fs = isSmall ? 32 : 38;
    counterSvg = `<g filter="url(#txtShadow)" fill="#FFFFFF" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="800" text-anchor="middle">
      <text x="${textX}" y="${Math.round(height * (isSmall ? 0.30 : 0.38))}" font-size="${fs}">Martina chegou! 💖</text>
    </g>`;
  } else {
    const mainNum = isMinutesOnly
      ? countdown.minutes > 0
        ? String(countdown.minutes)
        : '< 1'
      : isDaysZero
        ? String(countdown.hours)
        : String(countdown.days);
    const unitLine = isMinutesOnly
      ? countdown.minutes <= 1
        ? 'minuto para a Martina'
        : 'minutos para a Martina'
      : isDaysZero
        ? countdown.hours === 1
          ? 'hora para a Martina'
          : 'horas para a Martina'
        : countdown.days === 1
          ? 'dia para a Martina'
          : 'dias para a Martina';
    const subText = isMinutesOnly
      ? ''
      : isDaysZero
        ? `e ${countdown.minutes} ${countdown.minutes === 1 ? 'minuto' : 'minutos'}`
        : `e ${countdown.hours}h ${String(countdown.minutes).padStart(2, '0')}min`;

    counterSvg = `<g filter="url(#txtShadow)" fill="#FFFFFF" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" text-anchor="middle">
      <text x="${textX}" y="${Math.round(height * (isSmall ? 0.29 : 0.34))}" font-size="${isSmall ? 78 : 96}" font-weight="900">${escapeXml(mainNum)}</text>
      <text x="${textX}" y="${Math.round(height * (isSmall ? 0.365 : 0.445))}" font-size="${isSmall ? 20 : 24}" font-weight="800">${escapeXml(unitLine)}</text>
      <text x="${textX}" y="${Math.round(height * (isSmall ? 0.425 : 0.52))}" font-size="${isSmall ? 20 : 24}" font-weight="800">nascer</text>
      ${
        subText
          ? `<text x="${textX}" y="${Math.round(height * (isSmall ? 0.475 : 0.59))}" font-size="${isSmall ? 14 : 17}" font-weight="700" opacity="0.95">${escapeXml(subText)}</text>`
          : ''
      }
    </g>`;
  }

  // Herd inside hill
  const herdItems = isSmall
    ? [
        miniAnimalSvg('cow', 98, hillTop + 26, 0.76, false, isParty),
        miniAnimalSvg('sheep', 200, hillTop + 16, 0.76, false, isParty),
        miniAnimalSvg('horse', 302, hillTop + 26, 0.76, true, isParty),
      ]
    : [
        miniAnimalSvg('cow', 135, hillTop + 20, 0.78, false, isParty),
        miniAnimalSvg('horse', 285, hillTop + 12, 0.75, false, isParty),
        miniAnimalSvg('sheep', 445, hillTop + 13, 0.76, false, isParty),
        miniAnimalSvg('cow', 590, hillTop + 20, 0.78, true, isParty),
      ];

  // Fence pickets
  const picketCount = isSmall ? 7 : 11;
  const step = width / picketCount;
  const picketsSvg = Array.from({ length: picketCount }, (_, idx) => {
    const px = Math.round(idx * step + step * 0.25);
    const pw = Math.round(step * 0.48);
    const mid = px + Math.round(pw / 2);
    return `<g>
      <path d="M${px} ${fenceTop + 11} L${mid} ${fenceTop + 2} L${px + pw} ${fenceTop + 11} L${px + pw} ${height + 2} L${px} ${height + 2} Z" fill="#A16207" stroke="#422006" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="${mid}" cy="${fenceTop + Math.round(fenceHeight * 0.4)}" r="2.2" fill="#422006"/>
      <circle cx="${mid}" cy="${fenceTop + Math.round(fenceHeight * 0.74)}" r="2.2" fill="#422006"/>
    </g>`;
  }).join('');

  const confettiSvg = isParty
    ? [
        [0.08, 0.18, '#F472B6', 18],
        [0.18, 0.42, '#FDE047', -22],
        [0.32, 0.14, '#60A5FA', 35],
        [0.45, 0.38, '#4ADE80', -15],
        [0.58, 0.22, '#C084FC', 25],
        [0.72, 0.44, '#FB7185', -30],
        [0.84, 0.18, '#FDE047', 12],
        [0.92, 0.40, '#38BDF8', -18],
      ]
        .map(
          ([rx, ry, color, rot]) =>
            `<rect x="${Math.round(Number(rx) * width)}" y="${Math.round(
              Number(ry) * height
            )}" width="8" height="12" rx="2" fill="${color}" transform="rotate(${rot} ${Math.round(
              Number(rx) * width
            )} ${Math.round(Number(ry) * height)})"/>`
        )
        .join('')
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="pinkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FBCFE8"/>
        <stop offset="45%" stop-color="#FBD6EA"/>
        <stop offset="72%" stop-color="#FCE7F3"/>
        <stop offset="100%" stop-color="#FDF2F8"/>
      </linearGradient>
      <linearGradient id="domeGrad" x1="0" y1="0" x2="0" y2="1">
        ${
          isDay
            ? `<stop offset="0%" stop-color="#60A5FA"/>
               <stop offset="55%" stop-color="#93C5FD"/>
               <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0"/>`
            : `<stop offset="0%" stop-color="#0B132B"/>
               <stop offset="55%" stop-color="#1E293B"/>
               <stop offset="100%" stop-color="#3B426E" stop-opacity="0"/>`
        }
      </linearGradient>
      <radialGradient id="hillGrad" cx="50%" cy="20%" r="70%">
        <stop offset="0%" stop-color="#9AE66E"/>
        <stop offset="42%" stop-color="#86EFAC"/>
        <stop offset="100%" stop-color="#4ADE80"/>
      </radialGradient>
      <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.9"/>
        <stop offset="55%" stop-color="#FDE047" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#FDE047" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.65"/>
        <stop offset="60%" stop-color="#FEF08A" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#FEF08A" stop-opacity="0"/>
      </radialGradient>
      <filter id="txtShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.32"/>
      </filter>
    </defs>

    <!-- Fundo rosa -->
    <rect width="${width}" height="${height}" fill="url(#pinkSky)"/>

    <!-- Domo Dia/Noite -->
    <ellipse cx="${width / 2}" cy="${Math.round(domeHeight * 0.25)}" rx="${Math.round(
      width * 0.72
    )}" ry="${Math.round(domeHeight * 0.88)}" fill="url(#domeGrad)"/>

    ${starsSvg}
    ${sunOrMoonSvg}

    <!-- Nuvens -->
    ${cloudPath(width - Math.round(width * 0.24), Math.round(height * 0.05), isSmall ? 0.5 : 0.65)}
    ${cloudPath(-Math.round(width * 0.07), Math.round(height * 0.1), isSmall ? 0.44 : 0.52)}
    ${cloudPath(-Math.round(width * 0.06), Math.round(height * 0.58), isSmall ? 0.42 : 0.54)}

    ${confettiSvg}
    ${counterSvg}

    <!-- Morro verde curvo -->
    <ellipse cx="${width / 2}" cy="${height + Math.round(height * 0.16)}" rx="${Math.round(
      width * 0.74
    )}" ry="${Math.round(height * 0.44)}" fill="url(#hillGrad)" stroke="#BBF7D0" stroke-width="4"/>

    <!-- Rebanho no morro -->
    ${herdItems.join('')}

    <!-- Cerca de madeira -->
    <rect x="-4" y="${fenceTop + Math.round(fenceHeight * 0.31)}" width="${
      width + 8
    }" height="${Math.max(8, Math.round(fenceHeight * 0.17))}" fill="#854D0E" stroke="#422006" stroke-width="2"/>
    <rect x="-4" y="${fenceTop + Math.round(fenceHeight * 0.65)}" width="${
      width + 8
    }" height="${Math.max(8, Math.round(fenceHeight * 0.17))}" fill="#854D0E" stroke="#422006" stroke-width="2"/>
    ${picketsSvg}
  </svg>`;
}

export async function renderWidgetPng(params: {
  size: WidgetSize;
  theme: ThemeMode;
  countdown: CountdownResult;
}): Promise<Buffer> {
  const { size, theme, countdown } = params;
  const isSmall = size === 'small';
  const isParty = countdown.state === 'today' || countdown.state === 'born';
  const width = isSmall ? 400 : 720;
  const height = isSmall ? 400 : 360;

  const svg = buildBackdropSvg({ width, height, theme, countdown, size });

  const suffix = isParty ? '-festa' : '';
  const mascotBox = isSmall ? 92 : 108;

  const [horseBuf, sheepBuf, cowBuf] = await Promise.all([
    sharp(path.join(ASSETS_DIR, `cavalo${suffix}.png`))
      .resize(mascotBox, mascotBox, { fit: 'inside' })
      .toBuffer(),
    sharp(path.join(ASSETS_DIR, `ovelha${suffix}.png`))
      .resize(mascotBox + 6, mascotBox + 6, { fit: 'inside' })
      .toBuffer(),
    sharp(path.join(ASSETS_DIR, `vaquinha${suffix}.png`))
      .resize(mascotBox, mascotBox, { fit: 'inside' })
      .toBuffer(),
  ]);

  const composites: sharp.OverlayOptions[] = isSmall
    ? [
        { input: horseBuf, left: 32, top: 186 },
        { input: cowBuf, left: 274, top: 190 },
        { input: sheepBuf, left: 151, top: 194 },
      ]
    : [
        { input: horseBuf, left: 374, top: 132 },
        { input: cowBuf, left: 586, top: 136 },
        { input: sheepBuf, left: 478, top: 140 },
      ];

  return sharp(Buffer.from(svg)).composite(composites).png().toBuffer();
}
