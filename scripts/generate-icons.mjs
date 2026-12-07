import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE_IMAGE = path.join(ROOT, 'public', 'vaquinha.png');
const ICONS_DIR = path.join(ROOT, 'public', 'icons');
const PINK_BG = { r: 251, g: 207, b: 232, alpha: 1 }; // #FBCFE8

async function generateIcon(size, outPath, paddingRatio = 0.12) {
  const innerSize = Math.round(size * (1 - paddingRatio * 2));
  const trimmedBuffer = await sharp(SOURCE_IMAGE)
    .trim()
    .resize(innerSize, innerSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: PINK_BG,
    },
  })
    .composite([{ input: trimmedBuffer, gravity: 'center' }])
    .png()
    .toFile(outPath);
}

async function generateBadge(size, outPath) {
  const innerSize = Math.round(size * 0.8);
  const trimmedBuffer = await sharp(SOURCE_IMAGE)
    .trim()
    .resize(innerSize, innerSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: trimmedBuffer, gravity: 'center' }])
    .png()
    .toFile(outPath);
}

async function main() {
  await mkdir(ICONS_DIR, { recursive: true });
  await generateIcon(192, path.join(ICONS_DIR, 'icon-192.png'), 0.11);
  await generateIcon(512, path.join(ICONS_DIR, 'icon-512.png'), 0.11);
  await generateIcon(512, path.join(ICONS_DIR, 'icon-maskable-512.png'), 0.22);
  await generateIcon(180, path.join(ICONS_DIR, 'apple-touch-icon-180.png'), 0.11);
  await generateBadge(72, path.join(ICONS_DIR, 'badge-72.png'));
  await generateIcon(64, path.join(ROOT, 'public', 'favicon.png'), 0.1);
  console.log('Ícones PWA gerados com sucesso em public/icons/');
}

main().catch((err) => {
  console.error('Erro ao gerar ícones:', err);
  process.exit(1);
});
