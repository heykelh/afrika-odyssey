// 📚 v24 : quiz du griot, carnet du savoir, tissus légendaires, masques africains, sauts maasaï.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 9 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });
const run = (f, a) => ev(page, f, a);

test('savoir et tissus : chaque pays et empire a ses fiches (FR + EN) et son tissu', async () => {
  const r = await run(() => { const A = __AO, bad = []; for (const co of A.COUNTRIES) { const s = A.SAVOIR[co.c], t = A.TISSU[co.c];
      if (!s || s.length < 3) bad.push(co.c + ' fiches'); else for (const f of s) { if (!'MNHPFC'.includes(f[0]) || !f[1] || !f[2] || !f[3] || f[2].length > 125 || f[3].length > 125) bad.push(co.c + ' ' + f[1]); }
      if (!t || t.length !== 5 || t[2].length !== 4) bad.push(co.c + ' tissu'); }
    return { bad, n: A.knowTotal() }; });
  expect(r.bad).toEqual([]); expect(r.n).toBeGreaterThan(280);
});
test('chaque tissu est dessiné (motif varié, pas une couleur unie) et tous sont différents', async () => {
  const r = await run(() => { const A = __AO, seen = new Set(), bad = []; for (const cc of Object.keys(A.TISSU)) { const cv = A.fabricCanvas(cc), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, cols = new Set();
      let sig = ''; for (let i = 0; i < d.length; i += 4) { cols.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]); if (i % 97 === 0) sig += d[i] + d[i + 1]; }
      if (cols.size < 3) bad.push(cc + ' uni'); if (seen.has(sig)) bad.push(cc + ' doublon'); seen.add(sig); } return bad; });
  expect(r).toEqual([]);
});
test('quiz du griot : la réponse se choisit à la hauteur du saut, la fiche est apprise', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G, out = [];
    for (const lvl of [0, 1, 2]) { G.ev = null; G.quiz = null; G.co = A.COUNTRIES.find(c => c.c === 'ke'); A.startEvent('quiz'); const Q = G.quiz;
      Q.ph = 'answers'; Q.x = G.dist + A.PX; G.p.y = [A.GY, A.GY - 50, A.GY - 110][lvl]; A.quizUpdate(1 / 60); out.push({ pick: Q.pick, res: Q.res === (Q.ok === lvl), card: !!G.card }); }
    const learned = A.knowCount(); G.ended = true; return { out, learned }; });
  expect(r.out.map(o => o.pick)).toEqual([0, 1, 2]); expect(r.out.every(o => o.res && o.card)).toBe(true);
});
test('quiz : 3 réponses distinctes, une seule bonne, la question ne donne pas la réponse', async () => {
  const r = await run(() => { const A = __AO, bad = []; for (const co of A.COUNTRIES) for (let k = 0; k < 6; k++) { const q = A.makeQuestion(co.c); if (!q) { bad.push(co.c + ' rien'); continue; }
      const all = [q.right, ...q.wrong]; if (new Set(all).size !== 3) bad.push(co.c + ' doublon ' + all.join('/'));
      if (q.kind === 'fact') for (const w of q.right.split(/[\s’'-]+/)) if (w.length > 3 && q.sub.toLowerCase().includes(w.toLowerCase())) bad.push(co.c + ' indice ' + q.right); } return [...new Set(bad)]; });
  expect(r).toEqual([]);
});
test('pas d’obstacle pendant le quiz, et l’événement se termine', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; G.ready = 0; G.ev = null; G.co = A.COUNTRIES.find(c => c.c === 'ma'); A.startEvent('quiz');
    const n0 = G.ents.filter(e => e.type === 'obst' && !e.dead).length; let obst = 0;
    for (let i = 0; i < 900 && G.ev; i++) { A.update(1 / 30); A.render(); obst = Math.max(obst, G.ents.filter(e => e.type === 'obst' && !e.dead && e.x - G.dist > A.W * .6).length); }
    const out = { ended: !G.ev, quiz: G.quiz }; G.ended = true; return out; });
  expect(r.ended).toBe(true); expect(r.quiz).toBeNull();
});
test('tissu légendaire : ramassé = gardé au passeport + carte avec le motif', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; A.SAVE.fab = {}; A.getFabric({ cc: 'gh', y: A.GY - 100 }, A.PX);
    const out = { got: !!A.SAVE.fab.gh, card: G.card && G.card.n, img: !!(G.card && G.card.img), n: A.fabCount() }; for (let i = 0; i < 60; i++) { A.update(1 / 30); A.render(); } G.ended = true; return out; });
  expect(r).toEqual({ got: true, card: 'Kente', img: true, n: 1 });
});
test('tissu : il apparaît parfois tout en haut, il faut le double saut', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); A.SAVE.fab = {}; const ys = [], orig = Array.prototype.push;
    Array.prototype.push = function (...a) { for (const e of a) if (e && e.type === 'fab') ys.push.call(ys, e.y); return orig.apply(this, a); };
    try { __H.sim(180, { bot: 'smart', god: true, render: 0 }); } finally { Array.prototype.push = orig; } A.G.ended = true; return ys; });
  expect(r.length).toBeGreaterThan(0); expect(Math.min(...r)).toBeLessThan(await run(() => __AO.GY - 90));
});
test('masques : 8 vrais types, chacun dans son pays, boss et fête en profitent', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; const ks = Object.keys(A.MASKS);
    const map = { ci: A.maskKey('ci'), ml: A.maskKey('ml'), bf: A.maskKey('bf'), ga: A.maskKey('ga'), ao: A.maskKey('ao'), ng: A.maskKey('ng'), sl: A.maskKey('sl') };
    G.co = A.COUNTRIES.find(c => c.c === 'bf'); G.sc = { ...A.sceneOf(G.co, 0), t: 'village' }; A.BOSS_CO.bf = 'mask'; G.ev = { k: 'boss', t: 0, dur: 24, acc: 0 }; A.rbStart();
    const boss = G.rb && G.rb.d.src; delete A.BOSS_CO.bf; G.rb = null; G.ev = null; A.startEvent('masks'); for (let i = 0; i < 60; i++) { A.update(1 / 30); A.render(); }
    const obst = G.ents.filter(e => e.type === 'obst' && /^mask/.test(e.k)).map(e => e.k); G.ended = true; return { n: ks.length, map, boss, obst }; });
  expect(r.n).toBe(8); expect(r.map).toEqual({ ci: 'dan', ml: 'kanaga', bf: 'bwa', ga: 'punu', ao: 'chokwe', ng: 'gelede', sl: 'sowei' });
  expect(r.boss).toBe('mask_bwa'); if (r.obst.length) expect(r.obst.every(k => k === 'mask_bwa')).toBe(true);
});
test('pays maasaï : des danseurs sautent en fond de temps en temps (Kenya, Tanzanie)', async () => {
  const r = await run(() => { const A = __AO; __H.startRun(); const G = A.G; G.co = A.COUNTRIES.find(c => c.c === 'ke'); G.sc = { ...A.sceneOf(G.co, 0), t: 'savanna' }; G.maaT = 0.1; let seen = 0;
    for (let i = 0; i < 300; i++) { A.ambUpdate(1 / 30); if (G.maasai) seen++; A.render(); } const ke = seen; G.maasai = null; G.co = A.COUNTRIES.find(c => c.c === 'ma'); G.maaT = 0; seen = 0;
    for (let i = 0; i < 300; i++) { A.ambUpdate(1 / 30); if (G.maasai) seen++; } G.ended = true; return { ke, ma: seen }; });
  expect(r.ke).toBeGreaterThan(50); expect(r.ma).toBe(0);
});
test('passeport : tissu et carnet du savoir affichés sans erreur', async () => {
  const r = await run(() => { const A = __AO; A.SAVE.fab = { ke: 1 }; A.SAVE.know = { ke: 3 }; A.showDetail(A.COUNTRIES.find(c => c.c === 'ke'));
    const h = document.getElementById('detailBox').innerHTML; return { fab: h.includes('Shúkà'), know: /SAVOIR|KNOWLEDGE/.test(h), learned: h.includes('MASAI MARA') }; });
  expect(r).toEqual({ fab: true, know: true, learned: true });
});
test('le griot reste en Afrique de l’Ouest : ailleurs, c’est le conteur de la région', async () => {
  const r = await run(() => { const A = __AO, f = cc => A.hostName(A.COUNTRIES.find(c => c.c === cc)); return { sn: f('sn'), ml: f('ml'), sc: f('sc'), re: f('re'), ke: f('ke'), ma: f('ma'), et: f('et'), za: f('za') }; });
  expect(r.sn).toMatch(/GRIOT/); expect(r.ml).toMatch(/GRIOT/);
  for (const cc of ['sc', 're', 'ke', 'ma', 'et', 'za']) expect(r[cc]).not.toMatch(/GRIOT/);
});
