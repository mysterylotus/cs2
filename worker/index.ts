import { resources } from '../src/data/resources.ts';
import { locked } from './locked.ts';

type Statement = { bind(...values: unknown[]): Statement; first<T>(): Promise<T | null>; run(): Promise<unknown> };
type Database = { prepare(sql: string): Statement; batch(statements: Statement[]): Promise<unknown> };
type Mailer = { send(message: { from: { email: string; name: string }; to: string; subject: string; text: string; html: string }): Promise<unknown> };
export type Env = { ASSETS: { fetch(request: Request): Promise<Response> }; DB?: Database; EMAIL?: Mailer; FROM_EMAIL?: string };

const HOUR = 3_600_000;
const LINK_LIFE = 24 * HOUR;
const DEVICE_LIFE = 180 * 24 * HOUR;
const MAX_PER_EMAIL = 3;
const MAX_PER_VISITOR = 10;
const COOKIE = '__Host-cs_unlock';

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

async function hash(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

const newSecret = () => [...crypto.getRandomValues(new Uint8Array(32))].map((byte) => byte.toString(16).padStart(2, '0')).join('');

export function cleanEmail(value: unknown) {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(email) ? email : null;
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const text = await request.text();
  if (text.length > 2000) return null;
  try {
    const body = JSON.parse(text);
    return body && typeof body === 'object' ? body : null;
  } catch { return null; }
}

// Records the attempt first, so that parallel requests cannot slip under the limit.
async function overLimit(db: Database, key: string, max: number, now: number) {
  await db.prepare('INSERT INTO attempts (key, at) VALUES (?, ?)').bind(key, now).run();
  const row = await db.prepare('SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?').bind(key, now - HOUR).first<{ n: number }>();
  return (row?.n ?? 0) > max;
}

async function requestLink(request: Request, env: Env, now: number) {
  if (!env.DB || !env.EMAIL || !env.FROM_EMAIL) return json({ error: 'not-open' }, 503);
  const body = await readBody(request);
  const email = cleanEmail(body?.email);
  const resource = resources.find((item) => item.slug === body?.slug && item.locked);
  if (!body || !email || !resource) return json({ error: 'invalid' }, 400);
  if (body.company) return json({ ok: true }); // Hidden field: only bots fill it in.

  await env.DB.batch([
    env.DB.prepare('DELETE FROM unlocks WHERE expires_at < ?').bind(now),
    env.DB.prepare('DELETE FROM attempts WHERE at < ?').bind(now - HOUR),
  ]);
  const visitor = await hash(`visitor:${request.headers.get('CF-Connecting-IP') ?? 'unknown'}`);
  if (await overLimit(env.DB, visitor, MAX_PER_VISITOR, now)) return json({ error: 'too-many' }, 429);
  if (await overLimit(env.DB, await hash(`email:${email}`), MAX_PER_EMAIL, now)) return json({ error: 'too-many' }, 429);

  const token = newSecret();
  await env.DB.prepare('INSERT INTO unlocks (hash, kind, email, marketing, expires_at) VALUES (?, ?, ?, ?, ?)')
    .bind(await hash(token), 'link', email, body.marketing === true ? 1 : 0, now + LINK_LIFE).run();
  // The secret sits after the #, so it never reaches server logs or other sites.
  const link = `${new URL(request.url).origin}/resources#open=${resource.slug}.${token}`;
  try {
    await env.EMAIL.send({
      from: { email: env.FROM_EMAIL, name: 'Creative Suppliers' },
      to: email,
      subject: `Your link: ${resource.title}`,
      text: `Open your ${resource.title}:\n${link}\n\nThe link works for 24 hours and unlocks every resource on this device.\nIf you didn't ask for this, you can ignore it.\n\nCreative Suppliers`,
      html: `<p>Here is your ${resource.title}.</p><p><a href="${link}">Open it now</a></p><p>The link works for 24 hours and unlocks every resource on this device. If you didn't ask for this, you can ignore it.</p><p>Creative Suppliers</p>`,
    });
  } catch (error) {
    console.error('Unlock email failed', error instanceof Error ? error.message : 'unknown');
    return json({ error: 'send-failed' }, 502);
  }
  return json({ ok: true });
}

async function openLink(request: Request, env: Env, now: number) {
  if (!env.DB) return json({ error: 'not-open' }, 503);
  const token = (await readBody(request))?.token;
  if (typeof token !== 'string' || !/^[0-9a-f]{64}$/.test(token)) return json({ error: 'expired' }, 410);
  const link = await env.DB.prepare("SELECT email, marketing FROM unlocks WHERE hash = ? AND kind = 'link' AND expires_at > ?")
    .bind(await hash(token), now).first<{ email: string; marketing: number }>();
  if (!link) return json({ error: 'expired' }, 410);

  const device = newSecret();
  await env.DB.batch([
    // Marketing permission counts only once the address is confirmed. Leaving the box empty never removes an earlier yes.
    env.DB.prepare('INSERT INTO subscribers (email, confirmed_at, marketing_opt_in_at) VALUES (?, ?, ?) ON CONFLICT (email) DO UPDATE SET marketing_opt_in_at = COALESCE(marketing_opt_in_at, excluded.marketing_opt_in_at)')
      .bind(link.email, now, link.marketing ? now : null),
    env.DB.prepare('INSERT INTO unlocks (hash, kind, email, expires_at) VALUES (?, ?, ?, ?)')
      .bind(await hash(device), 'device', link.email, now + DEVICE_LIFE),
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': `${COOKIE}=${device}; Path=/; Max-Age=${DEVICE_LIFE / 1000}; HttpOnly; Secure; SameSite=Lax` });
}

async function lockedResources(request: Request, env: Env, now: number) {
  const secret = request.headers.get('Cookie')?.split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const device = secret && env.DB
    ? await env.DB.prepare("SELECT 1 AS ok FROM unlocks WHERE hash = ? AND kind = 'device' AND expires_at > ?").bind(await hash(secret), now).first()
    : null;
  return device ? json({ resources: locked }) : json({ error: 'locked' }, 401);
}

export async function handle(request: Request, env: Env, now = Date.now()): Promise<Response> {
  const url = new URL(request.url);
  if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
  // Browsers always send Origin on a POST, so this refuses forms on other sites.
  if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
  const route = `${request.method} ${url.pathname}`;
  if (route === 'POST /api/unlock') return requestLink(request, env, now);
  if (route === 'POST /api/open') return openLink(request, env, now);
  if (route === 'GET /api/resources') return lockedResources(request, env, now);
  return json({ error: 'not-found' }, 404);
}

export default { fetch: (request: Request, env: Env) => handle(request, env) };
