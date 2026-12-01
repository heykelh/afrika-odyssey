// ⚡ Performance : temps de chargement, images/s réelles, pire image, coût d'une image, CPU ralenti (téléphone d'entrée de gamme).
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });

test('chargement : jeu prêt en moins de 4 s', async ({ browser }, ti) => {
  const t0 = Date.now(); const page = await boot(browser, ti); const ms = Date.now() - t0;
  const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return n ? Math.round(n.domContentLoadedEventEnd) : 0; });
  await guard(page); await page.context().close();
  test.info().annotations.push({ type: 'perf', description: `prêt en ${ms} ms, DOMContentLoaded ${nav} ms` });
  expect(ms).toBeLessThan(4000);
});

async function measure(page, seconds) {
  return page.evaluate(async sec => { const t = []; let last = performance.now();
    await new Promise(res => { const end = last + sec * 1000; const f = now => { t.push(now - last); last = now; if (now < end) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    t.sort((a, b) => a - b); const p = q => t[Math.min(t.length - 1, Math.floor(t.length * q))];
    return { fps: Math.round(1000 * t.length / (sec * 1000)), p50: Math.round(p(.5)), p95: Math.round(p(.95)), max: Math.round(t[t.length - 1]) }; }, seconds);
}

test('fluidité en jeu : ≥ 45 images/s, 95 % des images < 34 ms', async ({ browser }, ti) => {
  const page = await boot(browser, ti); await ev(page, () => { __H.startRun(); __AO.show('play'); __AO.G.lives = 9; });
  await page.waitForTimeout(1500); const m = await measure(page, 6);
  test.info().annotations.push({ type: 'perf', description: JSON.stringify(m) });
  await guard(page); await page.context().close();
  expect(m.fps).toBeGreaterThanOrEqual(45); expect(m.p95).toBeLessThan(34);
});

test('coût d’une image de jeu (update + rendu) < 8 ms en moyenne', async ({ browser }, ti) => {
  const page = await boot(browser, ti); const ms = await ev(page, () => { __H.startRun(); const A = __AO; A.paused = true; const t0 = performance.now(); for (let i = 0; i < 300; i++) { A.update(1 / 60); A.render(); } A.paused = false; return (performance.now() - t0) / 300; });
  test.info().annotations.push({ type: 'perf', description: `${ms.toFixed(2)} ms / image` });
  await guard(page); await page.context().close(); expect(ms).toBeLessThan(8);
});

test('téléphone lent (CPU ÷4) : le jeu reste jouable ≥ 25 images/s @chromium-only', async ({ browser }, ti) => {
  const page = await boot(browser, ti); const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await ev(page, () => { __H.startRun(); __AO.show('play'); __AO.G.lives = 9; }); await page.waitForTimeout(1500);
  const m = await measure(page, 6); test.info().annotations.push({ type: 'perf', description: JSON.stringify(m) });
  await guard(page); await page.context().close(); expect(m.fps).toBeGreaterThanOrEqual(25);
});
