import type { VercelRequest, VercelResponse } from '@vercel/node';
import { deleteSubscriptionByEndpoint } from './_lib/redis';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const body = (req.body ?? {}) as {
    endpoint?: unknown;
    subscription?: { endpoint?: unknown };
  };
  const endpoint =
    typeof body.endpoint === 'string'
      ? body.endpoint
      : typeof body.subscription?.endpoint === 'string'
        ? body.subscription.endpoint
        : null;

  if (!endpoint || !endpoint.startsWith('https://')) {
    return res.status(400).json({ error: 'Endpoint inválido.' });
  }

  try {
    await deleteSubscriptionByEndpoint(endpoint);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Erro ao remover subscription:', error);
    return res.status(500).json({ error: 'Erro ao remover inscrição.' });
  }
}
