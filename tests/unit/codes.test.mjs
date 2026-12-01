// 🔑 Codes Premium (web) : génération, vérification, falsification, normalisation, API /api/redeem, anti-abus.
import { describe, it, expect, beforeEach } from 'vitest';
import fc from 'fast-check';
import { makeCode, checkCode, normalize, parseRevoked, MAX_SERIAL } from '../../api/_codes.js';

const S = 'secret-de-test-tres-long-123456';
let ipN = 0;
const { default: handler } = await import('../../api/redeem.js');
const res = () => { const r = { code: 0, body: null, h: {}, setHeader(k, v) { r.h[k] = v; }, status(c) { r.code = c; return r; }, send(b) { r.body = b; return r; } }; return r; };
const call = async (body, method = 'POST', ip) => { const r = res(); await handler({ method, body, headers: { 'x-forwarded-for': ip || `10.1.${(ipN >> 8) & 255}.${ipN++ & 255}` } }, r); return r; };
beforeEach(() => { process.env.CODE_SECRET = S; delete process.env.CODE_REVOKED; });

describe('codes Premium', () => {
  it('format AO-XXXX-XXXX-XXXX et vérification', () => { const c = makeCode(S, 1234); expect(c).toMatch(/^AO-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/); expect(checkCode(S, c)).toEqual({ serial: 1234 }); });
  it('aller-retour sur 300 numéros au hasard', () => fc.assert(fc.property(fc.integer({ min: 0, max: MAX_SERIAL }), n => checkCode(S, makeCode(S, n)).serial === n), { numRuns: 300 }));
  it('un autre secret ne valide pas le code', () => { expect(checkCode('autre-secret-tres-long-999999', makeCode(S, 7))).toBeNull(); });
  it('un seul caractère changé → refusé (sur 500 essais)', () => fc.assert(fc.property(fc.integer({ min: 0, max: MAX_SERIAL }), fc.integer({ min: 0, max: 11 }), fc.integer({ min: 1, max: 31 }), (n, pos, d) => {
    const A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', raw = normalize(makeCode(S, n)), ch = A[(A.indexOf(raw[pos]) + d) % 32];
    return checkCode(S, raw.slice(0, pos) + ch + raw.slice(pos + 1)) === null; }), { numRuns: 500 }));
  it('tolère minuscules, espaces, O/0, I/L/1', () => { const c = makeCode(S, 42), messy = ' ' + c.toLowerCase().replace(/-/g, ' ').replace(/0/g, 'o').replace(/1/g, 'l') + ' '; expect(checkCode(S, messy)).toEqual({ serial: 42 }); });
  it('déchets refusés', () => { for (const x of ['', 'AO-', 'abc', '<script>', 'AO-XXXX-XXXX-XXXX', null, undefined, '9'.repeat(40)]) expect(checkCode(S, x)).toBeNull(); });
  it('codes annulés (CODE_REVOKED)', () => { expect(checkCode(S, makeCode(S, 5), parseRevoked('3, 5;9'))).toBeNull(); expect(checkCode(S, makeCode(S, 6), parseRevoked('3,5,9'))).toEqual({ serial: 6 }); });
  it('secret trop court refusé par le générateur', () => { expect(() => makeCode('court', 1)).toThrow(); expect(() => makeCode(S, -1)).toThrow(); expect(() => makeCode(S, MAX_SERIAL + 1)).toThrow(); });
});

describe('API /api/redeem', () => {
  it('GET : diagnostic sans secret', async () => { const r = await call(undefined, 'GET'); const j = JSON.parse(r.body); expect(j).toEqual({ ok: true, service: 'redeem', configured: true }); expect(r.body).not.toContain(S); });
  it('code valide → ok + numéro', async () => { const r = await call({ code: makeCode(S, 77) }); expect(r.code).toBe(200); expect(JSON.parse(r.body)).toEqual({ ok: true, serial: 77 }); });
  it('code texte JSON (fetch) accepté', async () => { const r = await call(JSON.stringify({ code: makeCode(S, 78) })); expect(JSON.parse(r.body).ok).toBe(true); });
  it('code faux → ok:false', async () => { const r = await call({ code: 'AO-AAAA-BBBB-CCCC' }); expect(JSON.parse(r.body)).toEqual({ ok: false }); });
  it('mauvais corps → 400/413, autres méthodes → 405', async () => {
    expect((await call('{pas du json')).code).toBe(400); expect((await call({ code: 12 })).code).toBe(400); expect((await call([1])).code).toBe(400);
    expect((await call('x'.repeat(500))).code).toBe(413); for (const m of ['PUT', 'DELETE']) expect((await call({}, m)).code).toBe(405); });
  it('sans CODE_SECRET → 503 (jamais de code accepté)', async () => { delete process.env.CODE_SECRET; expect((await call({ code: makeCode(S, 1) })).code).toBe(503); });
  it('anti force brute : 429 au-delà de 10 essais en 10 min', async () => { let last; for (let i = 0; i < 12; i++) last = await call({ code: 'AO-0000-0000-0000' }, 'POST', '198.51.100.7'); expect(last.code).toBe(429); });
});
