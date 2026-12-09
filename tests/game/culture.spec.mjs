// 🥁 Cultures par pays, Kankourang (épreuve), Bida (boss à 7 têtes), menu titre en paysage.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';
import { COUNTRIES } from './_catalog.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 3 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });
const run = (f, a) => ev(page, f, a);

test('chaque pays réel a sa culture, courte, bilingue, avec une ambiance connue', async () => {
  const bad = await run(() => { const A = __AO, out = []; for (const co of A.COUNTRIES.filter(c => !c.bonus)) { const c = A.CULTURE[co.c];
    if (!c) { out.push(co.c + ' manquant'); continue; } if (c.length !== 5 || !['fest', 'masks'].includes(c[4])) out.push(co.c + ' format');
    for (const i of [2, 3]) if (c[i].length > 72) out.push(co.c + ' trop long ' + c[i].length); } return out; });
  expect(bad).toEqual([]);
});
for (const cc of ['sn', 'ml', 'et', 'bj']) test(`événement culture (${cc}) : carte affichée, tampon culture au passeport, rendu sans erreur`, async () => {
  const r = await run(cc => { const A = __AO; __H.startRun(); const co = A.COUNTRIES.find(c => c.c === cc); A.G.co = co; A.G.lastEv = null;
    let tries = 0; do { A.G.ev = null; A.startEvent(); } while (A.G.ev.k !== 'culture' && ++tries < 200);
    const k = A.G.ev.k, card = A.G.card && A.G.card.n; for (let i = 0; i < 90; i++) { A.update(1 / 30); A.render(); }
    const out = { k, card, cult: A.stOf(cc).cult, kind: A.G.ev ? A.G.ev.kind : 'fini' }; A.G.ended = true; return out; }, cc);
  expect(r.k).toBe('culture'); expect(r.card).toBeTruthy(); expect(r.cult).toBe(1);
});
test('la culture ne sort jamais dans un pays sans culture', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); A.G.co = A.COUNTRIES.find(c => c.c === 'sol'); let n = 0; for (let i = 0; i < 300; i++) { A.G.ev = null; A.G.lastEv = null; A.startEvent(); if (A.G.ev.k === 'culture') n++; if (A.G.rb) A.G.rb = null; } A.G.ended = true; return n; });
  expect(r).toBe(0);
});
const fight = (key, cc) => run(([key, cc]) => { const A = __AO; __H.startRun(); const G = A.G; G.co = A.COUNTRIES.find(c => c.c === cc); G.sc = A.sceneOf(G.co, 0);
  A.BOSS_CO[cc] = key; const old = Math.random; Math.random = () => 0.1; G.ev = { k: 'boss', t: 0, dur: 24, acc: 0 }; A.rbStart(); Math.random = old;
  const b = G.rb, out = { key: b.key, hp: b.hp, max: b.max, dur: G.ev.dur, card: G.card && G.card.n }; const s0 = G.score;
  for (let i = 0; i < 12 && G.rb && G.rb.hp > 0; i++) { b.inv = 0; b.st = 'throw'; b.sx = A.PX - b.w / 2; b.y = A.GY; G.p.vy = 200; G.p.y = b.y - b.h + 6; A.rbUpdate(0.001, b.y - b.h); }
  out.end = b.st; out.pts = G.score - s0; out.lives = G.lives; for (let i = 0; i < 120; i++) { A.update(1 / 30); A.render(); } G.ended = true; return out; }, [key, cc]);
test('Kankourang (Sénégal) : épreuve en 3 sauts, il repart dans la forêt, protection gagnée', async () => {
  const r = await fight('kank', 'sn');
  expect(r).toMatchObject({ key: 'kank', hp: 3, max: 3, end: 'flee' }); expect(r.card).toMatch(/KANKOURANG/); expect(r.pts).toBeGreaterThanOrEqual(5000);
});
test('Bida (Empire du Ghana) : 7 têtes, combat long, 25 000 points', async () => {
  const r = await fight('bida', 'wgd');
  expect(r).toMatchObject({ key: 'bida', hp: 7, max: 7, dur: 60, end: 'flee' }); expect(r.pts).toBeGreaterThanOrEqual(25000);
});
test('Bida reste franchissable : sa tête ne dépasse pas le sommet du double saut', async () => {
  const h = await run(() => { const im = __AO.bidaImg(7, 0); return __AO.BOSSES.bida.s * im.height / (im.hd || 1); });
  expect(h).toBeLessThanOrEqual(56); // à l’échelle 2.6 (73 px), Bida dépassait le double saut : combat impossible
});
test('Bida perd une tête par coup (image de plus en plus petite)', async () => {
  const r = await run(() => { const A = __AO, n = hp => { const c = A.bidaImg(hp, 0), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k; };
    return [7, 6, 5, 4, 3, 2, 1, 0].map(n); });
  for (let i = 1; i < r.length; i++) expect(r[i]).toBeLessThan(r[i - 1]);
});
test('écran titre en paysage (téléphone 844×390) : GALERIE visible sans faire défiler', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); await p.goto('/'); await p.waitForFunction(() => window.__AO && __AO.COUNTRIES.length > 70); await p.waitForTimeout(300);
  const box = await p.locator('#title [data-go="gallery"]').boundingBox(); await ctx.close();
  expect(box).not.toBeNull(); expect(box.y + box.height).toBeLessThanOrEqual(390);
});
test('fin de partie seulement quand il ne reste plus de vie (20 parties au hasard)', async () => {
  const bad = await run(() => { const A = __AO, out = []; for (let k = 0; k < 20; k++) { A.SAVE.tutoRun = 1; A.startGame(); const G = A.G; G.ready = 0; A.paused = true;
    for (let i = 0; i < 30 * 240 && !G.ended; i++) { if (Math.random() < .03) A.INPUT.jump = true; A.update(1 / 30); }
    if (G.ended && G.lives > 0) out.push(G.lives); A.paused = false; } A.show('title'); return out; });
  expect(bad).toEqual([]);
});
test('textes flottants : jamais superposés, jamais plus de 4', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; G.texts = []; for (const s of ['BOING', 'Aimant', 'Score x2', 'POINTS x2 !', '-1 VIE · RESTE 2', 'SÉRIE PERDUE']) A.floatText(A.PX, G.p.y - 44, s);
    const T = G.texts, over = []; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) if (Math.abs(T[i].y - T[j].y) < 17) over.push([T[i].txt, T[j].txt]); G.ended = true; return { n: T.length, over }; });
  expect(r.n).toBeLessThanOrEqual(4); expect(r.over).toEqual([]);
});
