import { createHmac, timingSafeEqual } from 'node:crypto';

export const WEBHOOK_PATH = '/api/v1/whatsapp/webhook';

type Config = { verifyToken: string; appSecret: string; accountId: string };
export function webhookConfig(env: NodeJS.ProcessEnv = process.env): Config | null {
  if (env.ECOROSE_WHATSAPP_WEBHOOK_MODE !== 'verify-only') return null;
  const verifyToken = env.ECOROSE_WHATSAPP_VERIFY_TOKEN ?? '';
  const appSecret = env.ECOROSE_WHATSAPP_APP_SECRET ?? '';
  const accountId = env.ECOROSE_WHATSAPP_WABA_ID ?? '';
  if (!/^[a-f0-9]{64}$/.test(verifyToken) ||
      !/^[a-fA-F0-9]{32}$/.test(appSecret) ||
      !/^\d{5,30}$/.test(accountId)) return null;
  return { verifyToken, appSecret, accountId };
}

export function verifyChallenge(query: Record<string, unknown>, token: string): string | null {
  const supplied = query['hub.verify_token'];
  const challenge = query['hub.challenge'];
  if (query['hub.mode'] !== 'subscribe' || typeof supplied !== 'string' ||
      !/^[a-f0-9]{64}$/.test(supplied) || !/^[a-f0-9]{64}$/.test(token) ||
      typeof challenge !== 'string' || !/^\d{1,64}$/.test(challenge)) return null;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(token)) ? challenge : null;
}

export function validSignature(raw: unknown, signature: unknown, secret: string): boolean {
  if (!Buffer.isBuffer(raw) || raw.length === 0 || raw.length > 32768 ||
      typeof signature !== 'string' || !/^sha256=[a-fA-F0-9]{64}$/.test(signature) ||
      !/^[a-fA-F0-9]{32}$/.test(secret)) return false;
  const expected = createHmac('sha256', secret).update(raw).digest();
  return timingSafeEqual(expected, Buffer.from(signature.slice(7), 'hex'));
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function validEnvelope(body: unknown, accountId: string): boolean {
  if (!record(body) || body.object !== 'whatsapp_business_account' ||
      !Array.isArray(body.entry) || body.entry.length === 0 ||
      !/^\d{5,30}$/.test(accountId)) return false;
  return body.entry.every((entry: unknown) => record(entry) && entry.id === accountId &&
      Array.isArray(entry.changes) && entry.changes.length > 0 &&
      entry.changes.every((change: unknown) => record(change) &&
        change.field === 'messages' && record(change.value)));
}
