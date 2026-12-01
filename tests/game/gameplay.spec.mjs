// 🎮 Gameplay du runner : déplacements, collisions, dégâts, cauris, bonus, portails, progression, sauvegarde.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 42 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });

const run = (f, a) => ev(page, f, a);

test('le mode AVENTURE est masqué (contenu payant futur), son code reste là', async () => {
  const r = await run(() => ({ flag: __AO.FEATURES.adventure, btn: getComputedStyle(document.getElementById('advBtn')).display, fn: typeof __AO.startAdv }));
  expect(r).toEqual({ flag: false, btn: 'none', fn: 'function' });
});
test('une partie démarre : 3 vies, score 0, un pays', async () => {
  const r = await run(() => { __H.startRun(); const G = __AO.G; return { lives: G.lives, score: G.score, co: !!G.co, mode: G.mode }; });
  expect(r).toEqual({ lives: 3, score: 0, co: true, mode: 'run' });
});
test('saut simple puis double saut', async () => {
  const r = await run(() => { const A = __AO, G = A.G, p = G.p; A.paused = true; G.ents = []; for (let i = 0; i < 30 && !p.ground; i++) A.update(1 / 30);
    A.INPUT.jump = true; A.update(1 / 30); const y1 = p.y; for (let i = 0; i < 5; i++) A.update(1 / 30); const high1 = p.y;
    A.INPUT.jump = true; A.update(1 / 30); for (let i = 0; i < 6; i++) A.update(1 / 30); const high2 = p.y; A.paused = false; return { up: high1 < y1, dbl: high2 < high1, jumps: p.jumps }; });
  expect(r.up).toBe(true); expect(r.dbl).toBe(true); expect(r.jumps).toBe(2);
});
test('glissade sous les obstacles', async () => {
  const r = await run(() => { const A = __AO, G = A.G, p = G.p; A.paused = true; for (let i = 0; i < 60 && !p.ground; i++) A.update(1 / 30); A.INPUT.down = true; A.update(1 / 30); const s = p.slide; A.paused = false; return s > 0; });
  expect(r).toBe(true);
});
test('un obstacle percuté retire une vie, puis invincibilité temporaire', async () => {
  const r = await run(() => { const A = __AO, G = A.G; G.lives = 3; G.p.inv = 0; G.pw = {}; A.hurt(); const l1 = G.lives, inv = G.p.inv; A.hurt(); return { l1, inv: inv > 0, l2: G.lives }; });
  expect(r).toEqual({ l1: 2, inv: true, l2: 2 });
});
test('le bouclier absorbe un coup', async () => {
  const r = await run(() => { const A = __AO, G = A.G; G.lives = 3; G.p.inv = 0; G.pw.shield = 1; A.hurt(); return { lives: G.lives, shield: G.pw.shield }; });
  expect(r).toEqual({ lives: 3, shield: 0 });
});
test('plus de vies = fin de partie et écran des résultats', async () => {
  const r = await run(() => { const A = __AO, G = A.G; G.lives = 1; G.p.inv = 0; G.pw = {}; A.hurt(); return { ended: G.ended, best: A.SAVE.best >= 0 }; });
  expect(r.ended).toBe(true);
});
test('cauris : +1, 10 points, compteur total qui ne repart pas à 0', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; const s0 = G.score; for (let i = 0; i < 150; i++) A.getCoin(100, 100); return { c: G.cauris, pts: G.score > s0 }; });
  expect(r).toEqual({ c: 150, pts: true });
});
test('100 cauris = 1 vie', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.lives = 3; G.cauris = 99; A.getCoin(100, 100); return G.lives; });
  expect(r).toBe(4);
});
for (const n of [500, 1000, 1500, 2000, 2500]) {
  test(`palier ${n} cauris = gros bonus + 1 vie`, async () => {
    const r = await run(n => { __H.startRun(); const A = __AO, G = A.G; G.lives = 3; G.cauris = n - 1; G.cmile = n - 500; A.getCoin(100, 100); return { cmile: G.cmile, lives: G.lives, ban: !!G.evBan }; }, n);
    expect(r).toEqual({ cmile: n, lives: 4, ban: true });
  });
}
for (const k of ['magnet', 'shield', 'x2', 'slow', 'heart', 'fever', 'wings', 'giant', 'speed', 'afrika']) {
  test(`bonus « ${k} » : s’active puis s’arrête proprement`, async () => {
    const r = await run(k => { __H.startRun(); const A = __AO, G = A.G; const l0 = G.lives; A.getPow(k, 100, 100); const on = k === 'heart' ? G.lives === l0 + 1 : k === 'shield' ? G.pw.shield === 1 : G.pw[k] > 0;
      __H.sim(16, { god: true, nopow: true }); return { on, off: k === 'heart' || k === 'shield' ? true : !(G.pw[k] > 0), star: !!A.AU.star }; }, k);
    expect(r.on).toBe(true); expect(r.off).toBe(true); expect(r.star).toBe(false);
  });
}
test('MAMA AFRIKA : invincible, démolit les obstacles', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.lives = 3; A.getPow('afrika', 100, 100); const before = G.lives; A.hurt(); return { inv: G.lives === before, fever: G.pw.fever > 0 }; });
  expect(r).toEqual({ inv: true, fever: true });
});
test('portail : un saut simple fait changer de pays', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; A.paused = true; G.ents = []; const co0 = G.co.c;
    for (let i = 0; i < 30 && !G.p.ground; i++) A.update(1 / 30);
    G.plan.length = G.pi + 1; G.plan[G.pi].end = G.dist + A.PX + 30; G.plan.push(A.mkSeg(A.pickCountry(G.co), G.plan[G.pi].end, G.v * 10));
    A.INPUT.jump = true; let warped = false; for (let i = 0; i < 90; i++) { A.update(1 / 30); if (G.warp) warped = true; }
    for (let i = 0; i < 80; i++) A.update(1 / 30); A.paused = false; return { warped, changed: G.co.c !== co0 }; });
  expect(r).toEqual({ warped: true, changed: true });
});
test('portail : rester au sol = on reste dans le pays (nouveau lieu)', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; A.paused = true; G.ents = []; const co0 = G.co.c;
    for (let i = 0; i < 30 && !G.p.ground; i++) A.update(1 / 30);
    G.plan.length = G.pi + 1; G.plan[G.pi].end = G.dist + A.PX + 60; G.plan.push(A.mkSeg(A.pickCountry(G.co), G.plan[G.pi].end, G.v * 10));
    let warped = false; for (let i = 0; i < 120; i++) { A.update(1 / 30); if (G.warp) warped = true; } A.paused = false; return { warped, same: G.co.c === co0, skipped: G.skipped >= 1 }; });
  expect(r).toEqual({ warped: false, same: true, skipped: true });
});
test('portail : un double saut l’esquive', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; A.paused = true; G.ents = []; const co0 = G.co.c;
    for (let i = 0; i < 30 && !G.p.ground; i++) A.update(1 / 30);
    G.plan.length = G.pi + 1; G.plan[G.pi].end = G.dist + A.PX + 90; G.plan.push(A.mkSeg(A.pickCountry(G.co), G.plan[G.pi].end, G.v * 10));
    A.INPUT.jump = true; A.update(1 / 30); A.update(1 / 30); A.update(1 / 30); A.INPUT.jump = true; let warped = false;
    for (let i = 0; i < 120; i++) { A.update(1 / 30); if (G.warp) warped = true; } A.paused = false; return { warped, same: G.co.c === co0 }; });
  expect(r).toEqual({ warped: false, same: true });
});
test('première visite : le lieu culte (Égypte → Gizeh)', async () => {
  const r = await run(() => { const A = __AO; A.stOf('eg').v = 0; const s = A.mkSeg(A.BY.eg, 0, 100); return s.sc.p; });
  expect(r).toMatch(/Gizeh|Giza/);
});
test('sauvegarde : record, pays visités et personnage gardés après rechargement', async () => {
  await run(() => { const A = __AO; A.SAVE.best = 123456; A.SAVE.look.name = 'Testeur'; A.stOf('sn').v = 3; A.persist(); });
  await page.reload(); await page.waitForFunction(() => window.__H && __H.ready());
  const r = await run(() => ({ best: __AO.SAVE.best, name: __AO.SAVE.look.name, sn: __AO.stOf('sn').v }));
  expect(r).toEqual({ best: 123456, name: 'Testeur', sn: 3 });
});
test('pause et reprise', async () => {
  const r = await run(() => { __H.startRun(); __AO.show('play'); __AO.togglePause(); const p1 = __AO.paused; __AO.togglePause(); return { p1, p2: __AO.paused }; });
  expect(r).toEqual({ p1: true, p2: false });
});
test('écrans : passeport, stats, personnage, tuto, aide s’ouvrent sans erreur', async () => {
  for (const s of ['map', 'stats', 'custom', 'tuto', 'help', 'title']) await run(s => document.querySelector(`[data-go="${s}"]`) ? document.querySelector(`[data-go="${s}"]`).click() : __AO.show(s), s);
  await page.waitForTimeout(300);
});
test('anglais : interface traduite', async ({ browser }, ti) => {
  const p2 = await boot(browser, ti, { lang: 'en' });
  const t = await p2.evaluate(() => document.getElementById('playBtn').textContent);
  await guard(p2); await p2.context().close(); expect(t).toMatch(/PLAY/);
});
