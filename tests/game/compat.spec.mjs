// 📱 Compatibilité : chaque navigateur / appareil / résolution (projets Playwright) joue le parcours essentiel.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 5 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });

test('écran titre lisible, bouton RUNNER visible et cliquable @compat', async () => {
  await expect(page.locator('#playBtn')).toBeVisible();
  const box = await page.locator('#playBtn').boundingBox(); expect(box.width).toBeGreaterThan(80);
  const vw = page.viewportSize(); expect(box.x + box.width).toBeLessThanOrEqual(vw.width + 1);
});
test('lancer une partie au clic / au doigt @compat', async () => {
  await ev(page, () => { __AO.SAVE.tutoRun = 1; });
  await page.locator('#playBtn').click(); await page.waitForTimeout(800);
  expect(await ev(page, () => __AO.SCREEN)).toBe('play');
});
test('le canvas remplit l’écran sans déborder @compat', async () => {
  const r = await ev(page, () => { const c = document.getElementById('game').getBoundingClientRect(); return { w: c.width, h: c.height, vw: innerWidth, vh: innerHeight }; });
  expect(r.w).toBeGreaterThan(200); expect(r.w).toBeLessThanOrEqual(r.vw + 1); expect(r.h).toBeLessThanOrEqual(r.vh + 1);
});
test('sauter au clavier ou au toucher @compat', async () => {
  await ev(page, () => { __AO.G.lives = 9; });
  if ((test.info().project.use || {}).hasTouch) await page.locator('#bA').tap().catch(() => page.locator('#game').tap());
  else await page.keyboard.press('Space');
  await page.waitForTimeout(150);
  expect(await ev(page, () => __AO.G.p.ground)).toBe(false);
});
test('10 s de jeu réel avec un robot @compat', async () => {
  for (let i = 0; i < 20; i++) { await ev(page, () => { const G = __AO.G; G.lives = 9; if (G.p.ground && Math.random() < .4) __AO.INPUT.jump = true; }); await page.waitForTimeout(500); }
  expect(await ev(page, () => __H.check())).toEqual([]);
});
test('rotation / redimensionnement en cours de partie @compat', async () => {
  const vw = page.viewportSize(); await page.setViewportSize({ width: vw.height, height: vw.width }); await page.waitForTimeout(400);
  await page.setViewportSize(vw); await page.waitForTimeout(400);
  expect(await ev(page, () => __H.check())).toEqual([]);
});
test('mettre l’appli en arrière-plan puis revenir @compat', async () => {
  await ev(page, () => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('blur')); window.dispatchEvent(new Event('focus')); });
  await page.waitForTimeout(300); expect(await ev(page, () => __H.check())).toEqual([]);
});
