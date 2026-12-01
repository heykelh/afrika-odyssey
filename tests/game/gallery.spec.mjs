// 🖼️ Galerie (tous les pays × tous les lieux × jour/coucher/nuit), HUD net, cauris, cohérence des royaumes d'autrefois, écran titre.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';
import { COUNTRIES } from './_catalog.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });
const run = (f, a) => ev(page, f, a);

test('écran titre : bouton ▶ JOUER, sans sous-titre', async () => {
  const r = await run(() => { const b = document.getElementById('playBtn'); return { t: b.textContent.trim(), sub: !!b.querySelector('.sub') }; });
  expect(r).toEqual({ t: '▶ JOUER', sub: false });
});
test('HUD dessiné sur son propre calque (net, pas tramé) pendant la partie, vide au titre', async () => {
  const r = await run(() => { const A = __AO, hc = document.getElementById('hudcv'), x = hc.getContext('2d');
    const ink = () => { const d = x.getImageData(0, 0, hc.width, 120).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; };
    A.show('title'); A.render(); const t0 = ink(); __H.startRun(); A.show('play'); A.render(); const t1 = ink(); A.G.ended = true; A.show('title');
    return { w: hc.width, t0, t1, same: hc.style.width === document.getElementById('game').style.width }; });
  expect(r.w).toBe(960); expect(r.t0).toBe(0); expect(r.t1).toBeGreaterThan(500); expect(r.same).toBe(true);
});
test('nouveau cauri : coquillage 9×11 avec sa fente', async () => {
  const r = await run(() => { const c = __AO.cauriCanvas(); return [c.width, c.height]; });
  expect(r).toEqual([9, 11]);
});
test('royaumes d’autrefois : jamais de gratte-ciel au loin ni de motos / plots', async () => {
  const bad = await run(() => { const A = __AO, out = [];
    for (const co of A.COUNTRIES) { if (co.r !== 'B' || co.c === 'sol') continue;
      co.ch.forEach((ch, i) => { for (const tod of ['day', 'dusk', 'night']) { const sc = A.todScene(A.sceneOf(co, i), tod);
        if (sc.far.includes('skyline')) out.push(co.c + ' ' + ch.p + ' skyline');
        const ms = A.MOBSETS[A.mobKey(sc)] || {}; for (const k of [...(ms.st || []), ...(ms.wk || [])]) if (['moto', 'cone'].includes(k)) out.push(co.c + ' ' + ch.p + ' ' + k); } }); }
    return out; });
  expect(bad).toEqual([]);
});
for (let k = 0; k < COUNTRIES.length; k += 15) {
  const part = COUNTRIES.slice(k, k + 15);
  // exhaustif (≈ 1 900 scènes) : Chromium seulement, sinon WebKit sans carte graphique dépasse le temps imparti en CI
  test(`galerie : ${part[0].c}…${part[part.length - 1].c}, chaque lieu en jour / coucher / nuit s’affiche sans erreur @chromium-only`, async () => {
    test.setTimeout(120000);
    const r = await run(([a, b]) => { const A = __AO; A.show('gallery'); let n = 0; const err = [];
      for (let ci = a; ci < b && ci < A.COUNTRIES.length; ci++) { const co = A.COUNTRIES[ci];
        for (let zi = 0; zi < co.ch.length; zi++) for (const tod of ['day', 'dusk', 'night']) {
          try { A.GAL.ci = ci; A.GAL.zi = zi; A.GAL.tod = tod; A.galApply(); A.update(1 / 30); A.render(); n++;
            if (A.G.co !== co || A.G.sc.p !== co.ch[zi].p) err.push(co.c + ' ' + zi + ' ' + tod + ' mauvais lieu'); }
          catch (e) { err.push(co.c + ' ' + zi + ' ' + tod + ' ' + e.message); } } }
      A.show('title'); return { n, err, head: document.getElementById('galHead').textContent.length }; }, [k, k + 15]);
    expect(r.err).toEqual([]); expect(r.n).toBeGreaterThan(part.length * 3 * 3); expect(r.head).toBeGreaterThan(5);
  });
}
test('galerie (échantillon, tous navigateurs) : un pays réel et un pays bonus, chaque lieu jour / coucher / nuit', async () => {
  const r = await run(() => { const A = __AO; A.show('gallery'); const err = []; let n = 0;
    for (const cc of ['sn', 'kmt']) { const ci = A.COUNTRIES.findIndex(c => c.c === cc), co = A.COUNTRIES[ci];
      for (let zi = 0; zi < co.ch.length; zi++) for (const tod of ['day', 'dusk', 'night']) { try { A.GAL.ci = ci; A.GAL.zi = zi; A.GAL.tod = tod; A.galApply(); A.update(1 / 30); A.render(); n++; } catch (e) { err.push(cc + zi + tod + ' ' + e.message); } } }
    A.show('title'); return { n, err }; });
  expect(r.err).toEqual([]); expect(r.n).toBeGreaterThanOrEqual(30);
});
