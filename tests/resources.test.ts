import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { resources } from '../src/data/resources.ts';
import { cleanEmail, handle, type Env } from '../worker/index.ts';
import { locked } from '../worker/locked.ts';

const site = 'https://example.test';
const HOUR = 3_600_000;

function setup() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../migrations/0001_resource_unlock.sql', import.meta.url), 'utf8'));
  const prepare = (sql: string, values: unknown[] = []): any => ({
    bind: (...next: unknown[]) => prepare(sql, next),
    first: async () => sqlite.prepare(sql).get(...values as never[]) ?? null,
    run: async () => sqlite.prepare(sql).run(...values as never[]),
  });
  const sent: { to: string; text: string }[] = [];
  const env = {
    ASSETS: { fetch: async () => new Response('page') },
    DB: { prepare, batch: async (statements: { run(): Promise<unknown> }[]) => { for (const statement of statements) await statement.run(); } },
    EMAIL: { send: async (message: { to: string; text: string }) => { sent.push(message); } },
    FROM_EMAIL: 'resources@example.test',
  } as unknown as Env;
  const post = (path: string, body: unknown, now = 0, headers = {}) => handle(new Request(site + path, { method: 'POST', body: JSON.stringify(body), headers: { Origin: site, ...headers } }), env, now);
  const ask = (extra = {}, now = 0) => post('/api/unlock', { slug: 'call-sheet', email: 'Jo@Example.com', ...extra }, now);
  const token = () => sent.at(-1)!.text.match(/#open=call-sheet\.([0-9a-f]{64})/)![1];
  const read = (cookie = '', now = 0) => handle(new Request(`${site}/api/resources`, { headers: { Cookie: cookie } }), env, now);
  const people = () => sqlite.prepare('SELECT * FROM subscribers').all() as { email: string; marketing_opt_in_at: number | null }[];
  return { env, sqlite, sent, post, ask, token, read, people };
}

test('locked text is withheld, then opens after the emailed link', async () => {
  const t = setup();
  assert.equal((await t.read()).status, 401);
  assert.equal((await t.ask()).status, 200);
  assert.equal(t.sent[0].to, 'jo@example.com');
  assert.equal(t.people().length, 0, 'not listed until confirmed');
  const opened = await t.post('/api/open', { token: t.token() });
  const cookie = opened.headers.get('Set-Cookie')!;
  assert.match(cookie, /HttpOnly; Secure; SameSite=Lax/);
  const response = await t.read(cookie.split(';')[0]);
  assert.deepEqual((await response.json() as { resources: unknown }).resources, locked);
  assert.equal((await t.read(cookie.split(';')[0], 181 * 24 * HOUR)).status, 401);
});

test('an emailed link cannot be used as a device cookie, and secrets are stored hashed', async () => {
  const t = setup();
  await t.ask();
  assert.equal((await t.read(`__Host-cs_unlock=${t.token()}`)).status, 401);
  assert.ok(!JSON.stringify(t.sqlite.prepare('SELECT * FROM unlocks').all()).includes(t.token()));
});

test('marketing needs a ticked box and a confirmed address, and a later blank keeps it', async () => {
  const t = setup();
  await t.ask();
  await t.post('/api/open', { token: t.token() });
  assert.equal(t.people()[0].marketing_opt_in_at, null);
  await t.ask({ marketing: true }, 5);
  assert.equal(t.people()[0].marketing_opt_in_at, null);
  await t.post('/api/open', { token: t.token() }, 7);
  assert.equal(t.people()[0].marketing_opt_in_at, 7);
  await t.ask({}, 8);
  await t.post('/api/open', { token: t.token() }, 9);
  assert.equal(t.people()[0].marketing_opt_in_at, 7);
});

test('links expire after a day and made-up links fail', async () => {
  const t = setup();
  await t.ask();
  assert.equal((await t.post('/api/open', { token: t.token() }, 25 * HOUR)).status, 410);
  assert.equal((await t.post('/api/open', { token: 'a'.repeat(64) })).status, 410);
});

test('repeat requests are limited, then allowed again after an hour', async () => {
  const t = setup();
  for (let i = 0; i < 3; i++) assert.equal((await t.ask()).status, 200);
  assert.equal((await t.ask()).status, 429);
  assert.equal(t.sent.length, 3);
  assert.equal((await t.ask({}, HOUR + 1)).status, 200);
});

test('one visitor cannot email many addresses', async () => {
  const t = setup();
  for (let i = 0; i < 10; i++) assert.equal((await t.ask({ email: `p${i}@example.com` })).status, 200);
  assert.equal((await t.ask({ email: 'last@example.com' })).status, 429);
});

test('bots, other sites and bad input send nothing', async () => {
  const t = setup();
  assert.equal((await t.ask({ company: 'Bot Ltd' })).status, 200);
  assert.equal((await t.post('/api/unlock', { slug: 'call-sheet', email: 'a@b.co' }, 0, { Origin: 'https://other.test' })).status, 403);
  for (const extra of [{ email: 'nope' }, { slug: 'missing' }, { slug: 'location-checklist' }]) assert.equal((await t.ask(extra)).status, 400);
  assert.equal(t.sent.length, 0);
  assert.equal(cleanEmail('a@b.co,c@d.co'), null);
});

test('a failed send and a missing setup are reported', async () => {
  const t = setup();
  t.env.EMAIL = { send: async () => { throw new Error('down'); } };
  assert.equal((await t.ask()).status, 502);
  t.env.EMAIL = undefined;
  assert.equal((await t.ask()).status, 503);
});

test('every locked resource has content, and its text is not in the public file', () => {
  for (const item of resources) {
    const sections = item.sections ?? locked[item.slug];
    assert.equal(item.locked, !item.sections);
    assert.equal(sections.flatMap((section) => section.items).length, parseInt(item.count), item.slug);
  }
});
