// 🔒 Tests de l'API /api/session : validation, injections, robots, limite anti-abus, taille, format du message, fuzzing.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import fc from 'fast-check';

let calls;
beforeEach(() => { calls = []; process.env.NTFY_TOPIC = 'topic-test'; delete process.env.TELEGRAM_BOT_TOKEN; delete process.env.DISCORD_WEBHOOK_URL;
  globalThis.fetch = vi.fn(async (u, o) => { calls.push([u, o]); return { ok: true, status: 200 }; }); });
const { default: handler } = await import('../../api/session.js');
let ipN = 0;
const req = (body, h = {}, method = 'POST') => ({ method, body, headers: { 'user-agent': 'Mozilla/5.0 (iPhone)', 'x-forwarded-for': `10.0.${(ipN >> 8) & 255}.${ipN++ & 255}`, 'x-vercel-ip-city': 'Lagny-sur-Marne', 'x-vercel-ip-country': 'FR', 'x-vercel-ip-country-region': 'IDF', ...h } });
const res = () => { const r = { code: 0, body: null, h: {}, setHeader(k, v) { r.h[k] = v; }, status(c) { r.code = c; return r; }, end() { return r; }, send(b) { r.body = b; return r; } }; return r; };
const call = async (...a) => { const r = res(); await handler(req(...a), r); return r; };
const SESSION = { kind: 'session', v: 'abc1234', dur: 754, lang: 'fr', dev: 'iPhone', br: 'Safari', scr: '390x844', hero: 'F', runs: [{ m: 'run', t: 600, s: 45210, c: 812, n: 24, l: 0 }], seen: 31, tot: 75, best: 45210, errs: 0, freezes: 0, events: [] };

describe('API /api/session', () => {
  it('GET : diagnostic sans secret', async () => { const r = await call(undefined, {}, 'GET'); expect(r.code).toBe(200); const j = JSON.parse(r.body); expect(j.ok).toBe(true); expect(j.canaux.ntfy).toBe(true); expect(r.body).not.toContain('topic-test'); });
  it('refuse les autres méthodes', async () => { for (const m of ['PUT', 'DELETE', 'PATCH']) expect((await call({}, {}, m)).code).toBe(405); });
  it('session valide → 204 + une notification', async () => { const r = await call(SESSION); expect(r.code).toBe(204); expect(calls).toHaveLength(1); expect(calls[0][0]).toBe('https://ntfy.sh/topic-test'); });
  it('le message contient ville, appareil, durée, score', async () => { await call(SESSION); const b = calls[0][1].body; for (const s of ['Lagny-sur-Marne', 'iPhone', 'Safari', '12 min 34 s', '45', '24 pays']) expect(b).toContain(s); });
  it('accepte le corps en texte JSON (sendBeacon)', async () => { expect((await call(JSON.stringify(SESSION))).code).toBe(204); });
  it('JSON invalide → 400', async () => { expect((await call('{pas du json')).code).toBe(400); });
  it('type inconnu → 400, aucune notification', async () => { expect((await call({ ...SESSION, kind: 'pirate' })).code).toBe(400); expect(calls).toHaveLength(0); });
  it('tableau / null → 400', async () => { expect((await call([1, 2])).code).toBe(400); expect((await call(null)).code).toBe(400); });
  it('corps trop gros → 413', async () => { expect((await call({ ...SESSION, pad: 'x'.repeat(20000) })).code).toBe(413); });
  it('robots ignorés', async () => { for (const ua of ['Googlebot/2.1', 'HeadlessChrome', 'Lighthouse', 'Slackbot-LinkExpanding']) { const r = await call(SESSION, { 'user-agent': ua }); expect(r.code).toBe(204); } expect(calls).toHaveLength(0); });
  it('limite anti-abus : 429 au-delà de 20 envois en 10 min', async () => { let last; for (let i = 0; i < 25; i++) { const r = res(); await handler(req(SESSION, { 'x-forwarded-for': '203.0.113.9' }), r); last = r.code; } expect(last).toBe(429); });
  it('injection : balises, Markdown, caractères de contrôle neutralisés', async () => {
    await call({ ...SESSION, dev: '<script>alert(1)</script>', br: '**gras**`code`', events: [{ type: 'report', note: '\u0000\u001b[31m<img src=x onerror=1>[lien](http://x)' }] });
    const b = calls[0][1].body; expect(b).not.toMatch(/<script|<img|\u0000|\u001b|\*\*|`|\[lien\]/);
  });
  it('nombres absurdes bornés (pas de NaN / Infinity)', async () => { await call({ ...SESSION, dur: 'Infinity', best: -5, runs: [{ m: 'run', t: 1e99, s: 'NaN', c: -1, n: 9e9 }] }); const b = calls[0][1].body; expect(b).not.toMatch(/NaN|Infinity|-1 cauris/); });
  it('en-têtes ntfy : titre ASCII, priorité haute pour un bug', async () => { await call({ ...SESSION, kind: 'crash', errs: 1, events: [{ type: 'error', where: 'loop', msg: 'TypeError' }] }); const h = calls[0][1].headers; expect(h.Priority).toBe('4'); expect(h.Title).toMatch(/^[\x20-\x7e]+$/); });
  it('Telegram et Discord si configurés', async () => { process.env.TELEGRAM_BOT_TOKEN = 't'; process.env.TELEGRAM_CHAT_ID = '1'; process.env.DISCORD_WEBHOOK_URL = 'https://discord.test/w'; await call(SESSION); expect(calls.map(c => c[0])).toEqual(expect.arrayContaining(['https://ntfy.sh/topic-test', 'https://api.telegram.org/bott/sendMessage', 'https://discord.test/w'])); });
  it('un canal en panne ne casse pas la réponse', async () => { globalThis.fetch = vi.fn(async () => { throw new Error('réseau'); }); expect((await call(SESSION)).code).toBe(204); });
  it('fuzzing : 1 000 corps aléatoires → jamais de plantage ni de code 5xx', async () => {
    await fc.assert(fc.asyncProperty(fc.anything({ maxDepth: 3 }), fc.constantFrom('session', 'crash', 'report', 'x'), async (junk, kind) => {
      const body = junk && typeof junk === 'object' && !Array.isArray(junk) ? { ...junk, kind } : junk;
      const r = await call(body); expect([204, 400, 413, 429]).toContain(r.code);
    }), { numRuns: 1000 });
  });
});
