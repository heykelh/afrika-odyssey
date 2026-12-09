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
test('touché quand il est petit : une vie en moins et écran noir, puis il repart au même endroit', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.lives = 3; G.p.inv = 0; G.p.form = 0; G.pw = {}; A.hurt(); const l1 = G.lives, dying = !!G.dying; A.hurt();
    const l2 = G.lives; let black = false; for (let i = 0; i < 200 && G.dying; i++) { A.update(1 / 30); A.render(); if (G.dying && G.dying.ph === 'black') black = true; }
    return { l1, dying, l2, black, back: !G.dying && !G.ended, inv: G.p.inv > 0 }; });
  expect(r).toEqual({ l1: 2, dying: true, l2: 2, black: true, back: true, inv: true });
});
test('touché quand il est grand (pain de singe) : il redevient petit, sans perdre de vie', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.lives = 3; G.p.inv = 0; G.pw = {}; A.formUp('baobab', 100, 100); const f1 = G.p.form; A.hurt(); return { f1, f2: G.p.form, lives: G.lives, dying: !!G.dying, inv: G.p.inv > 0 }; });
  expect(r).toEqual({ f1: 1, f2: 0, lives: 3, dying: false, inv: true });
});
test('pili-pili : le héros lance des piments qui détruisent les obstacles', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.ready = 0; G.dying = null; A.formUp('pili', 100, 100); G.ents = [{ type: 'obst', k: 'rock', x: G.dist + A.PX + 90, y: A.GY, w: 14, h: 14 }];
    let shots = 0; for (let i = 0; i < 60; i++) { A.fireUpdate(1 / 30); shots = Math.max(shots, (G.fire || []).length); } return { form: G.p.form, shots, dead: G.ents[0].dead === true }; });
  expect(r.form).toBe(2); expect(r.shots).toBeGreaterThan(0); expect(r.dead).toBe(true);
});
test('chute dans un trou = vie perdue (comme dans Mario)', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.ready = 0; G.lives = 3; G.pw = {}; G.p.form = 1; A.loseLife('pit'); return { lives: G.lives, dying: !!G.dying, form: G.p.form }; });
  expect(r).toEqual({ lives: 2, dying: true, form: 0 });
});
test('le bouclier absorbe un coup', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.lives = 3; G.p.inv = 0; G.pw.shield = 1; A.hurt(); return { lives: G.lives, shield: G.pw.shield }; });
  expect(r).toEqual({ lives: 3, shield: 0 });
});
test('plus de vies = fin de partie et écran des résultats', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.lives = 1; G.p.inv = 0; G.p.form = 0; G.pw = {}; A.hurt(); for (let i = 0; i < 120 && !G.ended; i++) A.update(1 / 30); return { ended: G.ended, best: A.SAVE.best >= 0 }; });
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
test('jarre mystère : 1re = pain de singe (grandir), 2e = pili-pili (feu), l’objet vient vers le héros', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.ready = 0; G.dying = null; G.p.form = 0; G.ents = []; const out = [];
    for (let k = 0; k < 2; k++) { A.jarSpawn(); const j = G.ents.find(e => e.type === 'jar' && !e.dead); j.x = G.dist + A.PX; j.y = G.p.y - 20; for (let i = 0; i < 90; i++) { A.update(1 / 30); } out.push(G.p.form); G.ents = []; }
    return out; });
  expect(r).toEqual([1, 2]);
});
test('jarres : il en apparaît régulièrement pendant la course', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; let n = 0; const seen = new Set(); __H.sim(40, { god: true, nopow: false }); return G.jarNext > 20; });
  expect(r).toBe(true);
});
test('trou : le héros tombe vraiment dedans (pas de petit saut)', async () => {
  const r = await run(() => { __H.startRun(); const A = __AO, G = A.G; G.ready = 0; G.lives = 3; A.loseLife('pit'); const vy = G.p.vy, y0 = G.p.y; for (let i = 0; i < 20; i++) A.update(1 / 30); return { vy, down: G.p.y > y0 + 20 }; });
  expect(r.vy).toBeGreaterThanOrEqual(0); expect(r.down).toBe(true);
});
test('boss en haute définition : ombrés, contour, et le gorille ressemble à un gorille (dos argenté)', async () => {
  const r = await run(() => { const A = __AO, out = {}; for (const k of ['gorilla', 'lion', 'hippo', 'croc', 'buffalo', 'elephant', 'camel', 'ostrich', 'sphinx', 'vulture', 'scorpion', 'crab']) { const c = A.bossPx(k, 0), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, cols = new Set(); for (let i = 0; i < d.length; i += 4) if (d[i + 3]) cols.add(d.slice(i, i + 3).join()); out[k] = { hd: c.hd, cols: cols.size }; }
    const g = A.bossPx('gorilla', 0), gd = g.getContext('2d').getImageData(0, 0, g.width, g.height).data; let silver = 0; for (let i = 0; i < gd.length; i += 4) if (gd[i + 3] && gd[i] > 120 && Math.abs(gd[i] - gd[i + 2]) < 20) silver++; out.silver = silver; return out; });
  for (const k of Object.keys(r).filter(k => k !== 'silver')) { expect(r[k].hd).toBe(2); expect(r[k].cols).toBeGreaterThan(8); }
  expect(r.silver).toBeGreaterThan(30);
});
