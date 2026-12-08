import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getWidgetState } from './_lib/widget-render';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const now = new Date();
  const { countdown, theme, headline, subtitle, targetDate } =
    getWidgetState(now);

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=60');

  return res.status(200).json({
    state: countdown.state,
    days: countdown.days,
    hours: countdown.hours,
    theme,
    headline,
    subtitle,
    targetDate,
    updatedAt: now.toISOString(),
    urls: {
      app: 'https://martina-baby.vercel.app',
      webWidget: 'https://martina-baby.vercel.app/widget?embed=1',
      imageSmall: 'https://martina-baby.vercel.app/api/widget-image?size=small',
      imageMedium: 'https://martina-baby.vercel.app/api/widget-image?size=medium',
    },
  });
}
