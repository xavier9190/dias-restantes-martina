import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_DIR = path.join(ROOT, 'api', '_assets');

const MASCOT_FILES = [
  'cavalo.png',
  'ovelha.png',
  'vaquinha.png',
  'cavalo-festa.png',
  'ovelha-festa.png',
  'vaquinha-festa.png',
];

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  for (const file of MASCOT_FILES) {
    const src = path.join(PUBLIC_DIR, file);
    const dest = path.join(OUT_DIR, file);
    const { data, info } = await sharp(src)
      .trim()
      .resize(240, 240, { fit: 'inside', withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toBuffer({ resolveWithObject: true });

    await sharp(data).toFile(dest);
    console.log(`${file} -> ${info.width}x${info.height} (${data.length} bytes)`);
  }
}

main().catch((err) => {
  console.error('Erro ao gerar assets de widget:', err);
  process.exit(1);
});
