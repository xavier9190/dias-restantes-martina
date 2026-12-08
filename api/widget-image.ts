import type { VercelRequest, VercelResponse } from '@vercel/node';
import type { ThemeMode } from '../src/lib/theme';
import {
  getWidgetState,
  renderWidgetPng,
  type WidgetSize,
} from './_lib/widget-render';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const rawSize = Array.isArray(req.query.size)
    ? req.query.size[0]
    : req.query.size;
  const size: WidgetSize = rawSize === 'small' ? 'small' : 'medium';

  const rawTheme = Array.isArray(req.query.theme)
    ? req.query.theme[0]
    : req.query.theme;

  const { countdown, theme: autoTheme } = getWidgetState(new Date());
  const theme: ThemeMode =
    rawTheme === 'day' || rawTheme === 'night' ? rawTheme : autoTheme;

  try {
    const pngBuffer = await renderWidgetPng({ size, theme, countdown });
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
    return res.status(200).send(pngBuffer);
  } catch (error) {
    console.error('Erro ao gerar imagem do widget:', error);
    return res.status(500).json({ error: 'Erro ao gerar imagem do widget.' });
  }
}
