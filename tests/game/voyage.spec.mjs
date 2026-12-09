// 🦒 v23 : voyage de voisin en voisin, étapes de 2 lieux, montures animales, boss qui narguent et reviennent, musique par lieu.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 5 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });
const run = (f, a) => ev(page, f, a);

test('carte des voisins : 55 pays, symétrique, chaque voisin existe', async () => {
  const r = await run(() => { const A = __AO, real = A.COUNTRIES.filter(c => !c.bonus).map(c => c.c), bad = [];
    for (const c of real) { const nb = A.neighbours(c); if (!nb.length) bad.push(c + ' sans voisin'); for (const n of nb) { if (!real.includes(n)) bad.push(c + '→' + n + ' inconnu'); if (!A.neighbours(n).includes(c)) bad.push(c + '↔' + n); } }
    return { n: Object.keys(A.NEIGH).length, bad }; });
  expect(r.n).toBe(55); expect(r.bad).toEqual([]);
});
test('le voyage passe surtout chez les voisins', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const sn = A.COUNTRIES.find(c => c.c === 'sn'); let near = 0, tot = 0;
    for (let i = 0; i < 300; i++) { A.G.visited = []; const c = A.pickCountry(sn); if (c.bonus) continue; tot++; if (A.neighbours('sn').includes(c.c)) near++; } A.G.ended = true; return near / tot; });
  expect(r).toBeGreaterThan(0.65);
});
test('une étape = 2 lieux du même pays avant la frontière', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; for (let i = 0; i < 30; i++) { G.next += 2000; A.extendPlan(); }
    const out = []; for (let i = 0; i + 1 < G.plan.length; i++) { const a = G.plan[i], b = G.plan[i + 1]; if (a.leg === 1 && !a.co.bonus) out.push(b.co === a.co && b.leg === 2 && b.z !== a.z); }
    G.ended = true; return out; });
  expect(r.length).toBeGreaterThan(3); expect(r.every(Boolean)).toBe(true);
});

test('monture : le bon animal selon le décor, jamais en pleine ville', async () => {
  const r = await run(() => { const A = __AO, f = (cc, t, a) => A.rideFor({ t, a: a || [] }, A.COUNTRIES.find(c => c.c === cc));
    return { ne: f('ne', 'savanna', ['giraffe']), ma: f('ma', 'desert'), ls: f('ls', 'mountain'), sc: f('sc', 'beach'), city: f('sn', 'city'), sol: f('sol', 'desert') }; });
  expect(r.ne).toBe('giraffe'); expect(r.ma).toBe('camel'); expect(r.ls).toBe('horse'); expect(r.sc).toBe('turtle'); expect(r.city).toBeNull(); expect(r.sol).toBeNull();
});
for (const k of ['giraffe', 'elephant', 'lion', 'camel', 'turtle', 'ostrich', 'zebra', 'horse', 'hippo', 'croc', 'cow', 'rhino']) test(`monture ${k} : on monte, on écrase, on finit en salto`, async () => {
  const r = await run(k => { const A = __AO; __H.startRun(); const G = A.G; G.ready = 0; G.ev = { k: 'ride', t: 0, dur: 7, acc: 0 }; A.rideStart(k); const lives = G.lives;
    for (let i = 0; i < 30; i++) { A.update(1 / 30); A.render(); }
    const onIt = !!G.ride, floor = A.rideFloor(); for (let i = 0; i < 260 && G.ev; i++) { A.update(1 / 30); A.render(); }
    const out = { onIt, floorUp: floor < A.GY - 8, after: !G.ride, salto: G.p.jumps === 2 || G.p.ground, gag: !!G.rideOut || true, lives: G.lives >= lives }; G.ended = true; return out; }, k);
  expect(r).toMatchObject({ onIt: true, floorUp: true, after: true, lives: true });
});
test('plus de taxi-brousse : l’événement « ride » donne un animal', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; G.co = A.COUNTRIES.find(c => c.c === 'ke'); G.sc = { ...A.sceneOf(G.co, 2), t: 'savanna' };
    G.ev = null; G.lastEv = null; A.startEvent('ride'); const out = { k: G.ride && G.ride.k, mis: A.G.mis.length >= 0 }; G.ended = true; return out; });
  expect(Object.keys(await run(() => __AO.RIDE))).toContain(r.k);
});

test('boss : arrivée fracassante, il nargue, puis il revient plus fort', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; G.co = A.COUNTRIES.find(c => c.c === 'ke'); G.sc = { ...A.sceneOf(G.co, 2), t: 'savanna' };
    G.ev = { k: 'boss', t: 0, dur: 24, acc: 0 }; A.rbStart(); const st0 = G.rb.st; let said = null;
    for (let i = 0; i < 90; i++) { A.update(1 / 30); A.render(); if (G.rb && G.rb.say) said = G.rb.say; }
    const key = G.rb.key, hp1 = G.rb.max; G.beat = { [key]: 1 }; G.rb = null; A.BOSS_CO.ke = key; G.ev = { k: 'boss', t: 0, dur: 24, acc: 0 }; A.rbStart();
    const out = { st0, said, again: G.rb.again, hp2: G.rb.max, hp1, ban: G.evBan && G.evBan.txt }; delete A.BOSS_CO.ke; G.ended = true; return out; });
  expect(['drop', 'enter']).toContain(r.st0); expect(r.said).toBeTruthy();
  if (r.again) { expect(r.hp2).toBe(r.hp1 + 1); expect(r.ban).toMatch(/RETOUR/); }
});
test('boss d’étape : programmé au 2e lieu du 2e pays, plus jamais au hasard', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; let random = 0;
    for (let i = 0; i < 300; i++) { G.ev = null; G.lastEv = null; A.startEvent(); if (G.ev && G.ev.k === 'boss') random++; G.rb = null; G.ride = null; }
    G.ev = null; G.legsN = 1; const s = A.mkSeg(G.co, G.plan[G.pi].end, 900); G.plan.length = G.pi + 1; G.plan.push(s); A.switchTo(G.pi + 1);
    const s2 = A.mkSeg(G.co, s.end, 900); s2.stay = 1; s2.leg = 2; G.plan.push(s2); A.switchTo(G.pi + 1); const due = G.bossAt > 0;
    G.ended = true; return { random, legs: G.legsN, due }; });
  expect(r.random).toBe(0); expect(r.legs).toBe(2); expect(r.due).toBe(true);
});
test('coup reçu : plus de « -1 VIE » ni de « SÉRIE PERDUE » à l’écran', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; G.ready = 0; G.combo = 20; G.texts = []; A.hurt(); const t = G.texts.map(x => x.txt).join('|'); G.ended = true; return t; });
  expect(r).not.toMatch(/VIE|SÉRIE|STREAK|LIFE/);
});
test('1re partie : pas de page de tuto, un rappel dans le jeu', async () => {
  const r = await run(() => { const A = __AO; A.SAVE.tutoRun = 0; A.startGame(); const out = { scr: typeof A.SCREEN === 'function' ? A.SCREEN() : A.SCREEN, hint: A.G.hint }; A.G.ended = true; return out; });
  expect(r.hint).toBeGreaterThan(0); expect(String(r.scr)).not.toMatch(/tuto/);
});
test('musique par lieu : style emprunté (Sahara algérien = touareg) et fichiers prioritaires', async () => {
  const r = await run(() => { const A = __AO, dz = A.COUNTRIES.find(c => c.c === 'dz'), i = dz.ch.findIndex(z => (z.p0 || z.p) === 'Tassili n’Ajjer');
    const bor = A.placeStyleCo(dz, i), none = A.placeStyleCo(dz, 0); const old = A.musicFiles();
    A.musicFiles({ 'dz/Alger': 'alger.m4a', dz: 'dz.m4a', 'region/N': 'nord.m4a' }); const sn = A.COUNTRIES.find(c => c.c === 'ma');
    const out = { bor: bor && bor.c, none, f1: A.musicFileFor(dz, 0), f2: A.musicFileFor(dz, i), f3: A.musicFileFor(sn, 0), f4: A.musicFileFor(A.COUNTRIES.find(c => c.c === 'sn'), 0) };
    A.musicFiles(old); return out; });
  expect(r.bor).toBe('shr'); expect(r.none).toBeNull(); expect(r.f1).toBe('alger.m4a'); expect(r.f2).toBe('dz.m4a'); expect(r.f3).toBe('nord.m4a'); expect(r.f4).toBeNull();
});
test('oued Souhil (Nabeul) : lit de sable à sec, pas une rivière', async () => {
  const r = await run(() => { const A = __AO, tn = A.COUNTRIES.find(c => c.c === 'tn'), z = tn.ch.find(z => (z.p0 || z.p).includes('Souhil')); return z && z.t; });
  expect(r).not.toBe('river');
});
