import { timingSafeEqual } from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import webpush from 'web-push';
import {
  DEFAULT_TARGET_DATE,
  formatNotificationMessage,
  getCountdown,
  type NotificationMode,
} from '../../src/lib/countdown';
import {
  deleteSubscriptionByHash,
  getAllSubscriptions,
} from '../_lib/redis';

function verifyBearerSecret(authHeader: string | undefined, secret: string): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length);
  const expected = Buffer.from(secret, 'utf8');
  const provided = Buffer.from(token, 'utf8');
  if (expected.length !== provided.length) return false;
  return timingSafeEqual(expected, provided);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return res.status(500).json({ error: 'CRON_SECRET não configurado.' });
  }

  if (!verifyBearerSecret(req.headers.authorization, cronSecret)) {
    return res.status(401).json({ error: 'Não autorizado.' });
  }

  const rawMode = Array.isArray(req.query.mode) ? req.query.mode[0] : req.query.mode;
  if (rawMode !== 'daily' && rawMode !== 'today') {
    return res.status(400).json({ error: 'Parâmetro mode inválido (use daily ou today).' });
  }
  const mode: NotificationMode = rawMode;

  const targetDate = process.env.TARGET_DATE?.trim() || DEFAULT_TARGET_DATE;
  const countdown = getCountdown(new Date(), targetDate);
  const message = formatNotificationMessage(countdown, mode);

  if (!message) {
    return res.status(200).json({
      ok: true,
      skipped: true,
      mode,
      state: countdown.state,
    });
  }

  const vapidPublicKey = process.env.VAPID_PUBLIC_KEY;
  const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
  const vapidSubject = process.env.VAPID_SUBJECT;

  if (!vapidPublicKey || !vapidPrivateKey || !vapidSubject) {
    return res.status(500).json({ error: 'Chaves VAPID não configuradas.' });
  }

  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);

  try {
    const subscriptions = await getAllSubscriptions();
    const payload = JSON.stringify({
      title: message.title,
      body: message.body,
      url: '/',
    });

    let sent = 0;
    let failed = 0;
    let removed = 0;

    await Promise.allSettled(
      subscriptions.map(async ({ id, subscription }) => {
        try {
          await webpush.sendNotification(subscription, payload, {
            urgency: 'high',
            TTL: 60 * 60 * 6,
          });
          sent += 1;
        } catch (err) {
          const statusCode =
            typeof err === 'object' && err !== null && 'statusCode' in err
              ? Number((err as { statusCode?: number }).statusCode)
              : 0;

          if (statusCode === 404 || statusCode === 410) {
            await deleteSubscriptionByHash(id);
            removed += 1;
          } else {
            failed += 1;
            console.error(`Falha ao enviar push para ${id}:`, err);
          }
        }
      })
    );

    return res.status(200).json({
      ok: true,
      mode,
      state: countdown.state,
      total: subscriptions.length,
      sent,
      failed,
      removed,
    });
  } catch (error) {
    console.error('Erro no cron de notificações:', error);
    return res.status(500).json({ error: 'Erro interno ao enviar notificações.' });
  }
}
