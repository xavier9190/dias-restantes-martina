import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  saveSubscription,
  type PushSubscriptionRecord,
} from './_lib/redis';

function isValidSubscription(input: unknown): input is PushSubscriptionRecord {
  if (!input || typeof input !== 'object') return false;
  const sub = input as Partial<PushSubscriptionRecord>;
  return (
    typeof sub.endpoint === 'string' &&
    sub.endpoint.startsWith('https://') &&
    Boolean(sub.keys) &&
    typeof sub.keys?.p256dh === 'string' &&
    sub.keys.p256dh.length > 0 &&
    typeof sub.keys?.auth === 'string' &&
    sub.keys.auth.length > 0
  );
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const body = (req.body ?? {}) as { subscription?: unknown };
  const candidate = body.subscription ?? body;

  if (!isValidSubscription(candidate)) {
    return res.status(400).json({ error: 'Subscription push inválida.' });
  }

  try {
    const id = await saveSubscription(candidate);
    return res.status(200).json({ ok: true, id });
  } catch (error) {
    console.error('Erro ao salvar subscription:', error);
    return res.status(500).json({ error: 'Erro ao salvar inscrição.' });
  }
}
