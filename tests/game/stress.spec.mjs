// 🔥 Stress : beaucoup d'ennemis, longues parties, saturation des particules et du son, mémoire.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 3 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });

test('300 obstacles et oiseaux à l’écran en même temps', async () => {
  const r = await ev(page, () => { __H.startRun(); const A = __AO, G = A.G, mobs = Object.keys(A.MOB);
    for (let i = 0; i < 300; i++) G.ents.push(i % 2 ? { type: 'obst', k: mobs[i % mobs.length], x: G.dist + 140 + i * 6, y: A.GY, w: 14, h: 14, n: 1 } : { type: 'bird', k: 'vulture', x: G.dist + 140 + i * 6, y: A.GY - 25, w: 14, h: 10, phase: 0 });
    const t0 = performance.now(); const s = __H.sim(10, { god: true, render: 1 }); return { ...s, ms: Math.round(performance.now() - t0) }; });
  expect(r.bad).toEqual([]);
});
test('3 000 particules + pluie de cauris', async () => {
  const r = await ev(page, () => { __H.startRun(); const G = __AO.G; for (let i = 0; i < 3000; i++) G.parts.push({ x: Math.random() * 480, y: Math.random() * 270, vx: 0, vy: 0, life: 2, col: '#fff', s: 2 }); G.cauriRain = 400; return __H.sim(8, { god: true, render: 2 }); });
  expect(r.bad).toEqual([]);
});
test('partie de 2 heures en accéléré (≈ 500 pays traversés) @chromium-only', async () => {
  test.setTimeout(process.env.FULL ? 900_000 : 300_000);
  const minutes = process.env.FULL ? 120 : 30;
  const r = await ev(page, mins => { __H.startRun(); let tot = { steps: 0, countries: new Set() }, last; const G0 = __AO.G;
    for (let m = 0; m < mins; m++) { last = __H.sim(60, { bot: 'smart', god: true, render: 60 }); tot.steps += last.steps; if (last.bad.length) return { bad: last.bad, m };
      if (__AO.G !== G0) return { bad: ['partie relancée ?'], m }; }
    const G = __AO.G; return { bad: [], steps: tot.steps, visited: G.visited ? G.visited.length : 0, plan: G.plan.length, ents: G.ents.length, parts: G.parts.length, spr: __AO.SPR.size }; }, minutes);
  expect(r.bad).toEqual([]);
  expect(r.ents).toBeLessThan(400); expect(r.parts).toBeLessThan(2000); expect(r.spr).toBeLessThan(400);
});
test('musique : 200 changements de pays d’affilée, voix audio bornées', async () => {
  const r = await ev(page, async () => { const A = __AO; for (let i = 0; i < 200; i++) { const co = A.COUNTRIES[i % A.COUNTRIES.length]; try { A.buildStyle(co, i % 8, null); } catch (e) { return { err: e.message }; } }
    const trace=[];for (let k = 0; k < 100 && (A.AU.voices | 0) >= 400; k++) { await new Promise(r => setTimeout(r, 100)); if(k%10===0)trace.push(A.AU.voices|0); } console.log('VOICES', JSON.stringify(trace), A.AU.ctx && A.AU.ctx.state, A.AU.ctx && A.AU.ctx.currentTime); // les sons des simulations accélérées se terminent
    return { voices: A.AU.voices | 0 }; });
  expect(r.err).toBeUndefined(); expect(r.voices).toBeLessThan(400);
});
test('mémoire : pas de fuite sur 40 changements de pays réels @chromium-only', async () => {
  const r = await ev(page, async () => { __H.startRun(); const A = __AO, G = A.G; const mem = () => performance.memory ? performance.memory.usedJSHeapSize / 1048576 : 0; const m0 = mem();
    for (let i = 0; i < 40; i++) { const co = A.pickCountry(G.co); A.G.plan.length = A.G.pi + 1; A.G.plan.push(A.mkSeg(co, A.G.plan[A.G.pi].end, A.G.v * 10)); A.switchTo(A.G.pi + 1); for (let k = 0; k < 20; k++) { A.update(1 / 30); A.render(); } }
    return { m0: Math.round(m0), m1: Math.round(mem()), spr: A.SPR.size }; });
  if (r.m0) expect(r.m1).toBeLessThan(r.m0 + 120);
  expect(r.spr).toBeLessThan(400);
});
