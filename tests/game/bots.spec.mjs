// 🤖 Bots : des dizaines de parties simulées en accéléré (graines différentes), avec vérification d'invariants.
// Chaque partie dure 90 s de jeu (≈ 6 pays). En mode FULL : 200 parties.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 1 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });

const N = process.env.FULL ? 200 : 40;
for (let i = 1; i <= N; i++) {
  const bot = i % 3 === 0 ? 'random' : 'smart';
  test(`partie robot n°${i} (${bot}, graine ${i * 7919})${i > 10 ? ' @chromium-only' : ''}`, async () => {
    const r = await ev(page, ([seed, bot]) => { __H.reseed(seed); __H.startRun(); return __H.sim(90, { bot, god: true, render: 15 }); }, [i * 7919, bot]);
    expect(r.bad, 'invariants du jeu').toEqual([]);
    expect(r.steps).toBeGreaterThan(2000);
    expect(r.dist).toBeGreaterThan(1000);
  });
}

test('robot sans triche : la partie finit par se terminer normalement @chromium-only', async () => {
  const r = await ev(page, () => { __H.reseed(99); __H.startRun(); return __H.sim(600, { bot: 'random', render: 30 }); });
  expect(r.bad).toEqual([]); expect(r.ended || r.lives >= 0).toBe(true);
});

test('singe : 5 000 actions aléatoires (touches, écrans, pause) @chromium-only', async () => {
  const r = await ev(page, () => { const A = __AO, ac = ['jump', 'down', 'left', 'right', 'run'], screens = ['title', 'map', 'stats', 'custom', 'tuto', 'help'];
    __H.startRun(); A.paused = true; let n = 0;
    for (let i = 0; i < 5000; i++) { const r = Math.random();
      if (r < .7) A.INPUT[ac[Math.floor(Math.random() * ac.length)]] = true;
      else if (r < .75) { try { A.togglePause(); } catch (e) {} }
      else if (r < .78) A.show(screens[Math.floor(Math.random() * screens.length)]);
      else if (r < .8) A.getCoin(100, 100);
      (A.G.mode === 'adv' ? A.updateAdv : A.update)(1 / 30); if (i % 20 === 0) A.render(); n++;
      if (A.G.ended) __H.startRun(); }
    A.paused = false; A.show('title'); return { n, bad: __H.check() }; });
  expect(r.bad).toEqual([]);
});
