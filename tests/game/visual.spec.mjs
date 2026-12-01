// 🎨 Tests visuels : chaque décor de chaque pays (jour / coucher / nuit), chaque monument, ennemi, animal et boss.
// Détection automatique d'anomalies : image vide, couleur « magenta » (palette manquante), écran uni.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';
import { COUNTRIES, MONS, MOBS, BOSSES, FAUNA } from './_catalog.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 7 }); await ev(page, () => __H.startRun()); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });

// analyse d'une image : pixels opaques, magenta, nombre de couleurs
const STATS = `(cv)=>{const x=cv.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,cv.width,cv.height).data;let op=0,mag=0;const cols=new Set();
  for(let i=0;i<d.length;i+=4){if(d[i+3]>0){op++;if(d[i]>240&&d[i+1]<20&&d[i+2]>240)mag++;if(cols.size<300)cols.add(d[i]<<16|d[i+1]<<8|d[i+2]);}}return {op,mag,cols:cols.size,w:cv.width,h:cv.height};}`;

for (const c of COUNTRIES) {
  test(`décors ${c.c} — tous les lieux, jour / coucher / nuit`, async () => {
    const r = await ev(page, ([cc, STATS]) => { const A = __AO, G = A.G, co = A.BY[cc], st = eval(STATS), bad = []; A.paused = true;
      for (let z = 0; z < co.ch.length; z++) for (const tod of ['day', 'dusk', 'night']) {
        const sc = A.todScene(A.sceneOf(co, z), tod); G.co = co; G.sc = sc; G.plan[G.pi].sc = sc; G.plan[G.pi].co = co; G.prevSc = null; G.fade = 0; G.ev = null; G.lives = 9;
        A.render(); const s = st(document.getElementById('game'));
        if (s.cols < 12) bad.push(`${co.ch[z].p} (${tod}) : image presque unie (${s.cols} couleurs)`);
      }
      A.paused = false; return bad; }, [c.c, STATS]);
    expect(r).toEqual([]);
  });
}

test(`${MONS.length} monuments dessinés sans anomalie @chromium-only`, async () => {
  const r = await ev(page, ([mons, STATS]) => { const A = __AO, st = eval(STATS), bad = [];
    for (const k of mons) { const cv = document.createElement('canvas'); cv.width = 260; cv.height = 240; const c = cv.getContext('2d');
      try { A.MON[k](c, 40, 220); } catch (e) { bad.push(`${k} : ${e.message}`); continue; }
      const s = st(cv); if (s.op < 60) bad.push(`${k} : presque invisible (${s.op} px)`); if (s.mag) bad.push(`${k} : ${s.mag} px magenta`); }
    return bad; }, [MONS, STATS]);
  expect(r).toEqual([]);
});

for (const k of MOBS) {
  test(`ennemi « ${k} » : toutes ses images @chromium-only`, async () => {
    const r = await ev(page, ([k, STATS]) => { const A = __AO, st = eval(STATS), bad = [], m = A.MOB[k];
      for (let f = 0; f < (m.f ? m.f.length : 2); f++) { const cv = A.mobCanvas(k, f), s = st(cv); if (s.op < 10) bad.push(`image ${f} vide`); if (s.mag) bad.push(`image ${f} : ${s.mag} px magenta (couleur manquante)`); }
      return bad; }, [k, STATS]);
    expect(r).toEqual([]);
  });
}
for (const k of BOSSES) {
  test(`boss « ${k} » @chromium-only`, async () => {
    const r = await ev(page, ([k, STATS]) => { const A = __AO, st = eval(STATS), b = A.BOSSES[k], cv = A.bossImg(b, 0); if (!cv) return ['aucune image']; const s = st(cv); return [s.op < 30 ? 'image vide' : '', s.mag ? 'magenta' : ''].filter(Boolean); }, [k, STATS]);
    expect(r).toEqual([]);
  });
}
for (const k of FAUNA) {
  test(`animal du décor « ${k} » @chromium-only`, async () => {
    const r = await ev(page, ([k, STATS]) => { const cv = __AO.faunaImg(k), st = eval(STATS); if (!cv) return ['aucune image']; const s = st(cv); return [s.op < 20 ? 'image vide' : '', s.mag ? 'magenta' : ''].filter(Boolean); }, [k, STATS]);
    expect(r).toEqual([]);
  });
}

test('personnages : 400 combinaisons homme / femme sans anomalie', async () => {
  const r = await ev(page, STATS => { const A = __AO, st = eval(STATS), rnd = k => Math.floor(Math.random() * k), bad = [];
    const outs = [{ t: 'base', c: ['#e40058', '#2058c0', '#ffffff'], hat: 'none', pat: 'plain', acc: 'none' }, ...A.COUNTRIES.map(c => c.out)];
    for (let i = 0; i < 400; i++) { const L = { skin: rnd(A.SKINS.length), hair: rnd(A.HAIRS.length), hairCol: rnd(A.HAIRCOL.length), eyes: rnd(A.EYES.length), beard: rnd(A.BEARDS.length), tee: rnd(A.TEES.length), sex: rnd(2), top: rnd(A.TOPS.length), pants: rnd(A.PANTS.length), shoes: rnd(A.SHOES.length), acc: rnd(A.ACCS.length), name: 'T' };
      for (const fr of ['stand', 'jump', 'r0', 'slide']) { const s = st(A.heroSprite(L, outs[i % outs.length], fr)); if (s.op < 120 || s.mag) { bad.push(JSON.stringify(L) + ' ' + fr); break; } } }
    return bad.slice(0, 5); }, STATS);
  expect(r).toEqual([]);
});

test('icônes : cauri, MAMA AFRIKA, bonus', async () => {
  const r = await ev(page, STATS => { const A = __AO, st = eval(STATS), bad = [];
    for (const [n, cv] of [['cauri', A.cauriCanvas()], ['afrika', A.afrikaCanvas()]]) { const s = st(cv); if (s.op < 40 || s.mag) bad.push(n); }
    return bad; }, STATS);
  expect(r).toEqual([]);
});

test('capture de référence : écran titre et jeu @compat', async () => {
  await ev(page, () => { __AO.show('title'); });
  await page.screenshot({ path: test.info().outputPath('titre.png') });
  await ev(page, () => { __H.startRun(); __AO.show('play'); });
  await page.waitForTimeout(800);
  await page.screenshot({ path: test.info().outputPath('jeu.png') });
});
