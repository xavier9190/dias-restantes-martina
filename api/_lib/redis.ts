import { createHash } from 'node:crypto';
import { Redis } from '@upstash/redis';

export const SUBSCRIPTIONS_KEY = 'martina:subscriptions';

export interface PushSubscriptionRecord {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
  createdAt?: string;
}

export function getRedisClient(): Redis {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    throw new Error(
      'Variáveis UPSTASH_REDIS_REST_URL / KV_REST_API_URL não configuradas.'
    );
  }
  return new Redis({ url, token });
}

export function hashEndpoint(endpoint: string): string {
  return createHash('sha256').update(endpoint).digest('hex');
}

export async function saveSubscription(
  subscription: PushSubscriptionRecord
): Promise<string> {
  const redis = getRedisClient();
  const id = hashEndpoint(subscription.endpoint);
  const record: PushSubscriptionRecord = {
    endpoint: subscription.endpoint,
    expirationTime: subscription.expirationTime ?? null,
    keys: {
      p256dh: subscription.keys.p256dh,
      auth: subscription.keys.auth,
    },
    createdAt: new Date().toISOString(),
  };

  await redis.hset(SUBSCRIPTIONS_KEY, { [id]: JSON.stringify(record) });
  return id;
}

export async function deleteSubscriptionByEndpoint(
  endpoint: string
): Promise<void> {
  const redis = getRedisClient();
  const id = hashEndpoint(endpoint);
  await redis.hdel(SUBSCRIPTIONS_KEY, id);
}

export async function deleteSubscriptionByHash(id: string): Promise<void> {
  const redis = getRedisClient();
  await redis.hdel(SUBSCRIPTIONS_KEY, id);
}

export async function getAllSubscriptions(): Promise<
  Array<{ id: string; subscription: PushSubscriptionRecord }>
> {
  const redis = getRedisClient();
  const raw = await redis.hgetall<Record<string, string | PushSubscriptionRecord>>(
    SUBSCRIPTIONS_KEY
  );
  if (!raw) return [];

  const entries: Array<{ id: string; subscription: PushSubscriptionRecord }> = [];
  for (const [id, value] of Object.entries(raw)) {
    try {
      const parsed =
        typeof value === 'string'
          ? (JSON.parse(value) as PushSubscriptionRecord)
          : value;
      if (parsed?.endpoint && parsed?.keys?.p256dh && parsed?.keys?.auth) {
        entries.push({ id, subscription: parsed });
      }
    } catch {
      // Ignora registro corrompido
    }
  }
  return entries;
}
