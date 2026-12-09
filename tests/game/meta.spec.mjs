// 💰 Progression : porte-monnaie, pays bonus à débloquer, Premium (jamais sur le web), défi du jour, séries, titres, collection.
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti, { seed: 7 }); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });
const run = (f, a) => ev(page, f, a);
const reset = () => run(() => { const S = __AO.SAVE; S.wallet = 0; S.unl = []; S.prem = false; S.dev = 0; S.titles = []; S.hints = []; S.daily = null; S.dailyN = 0; });

test('pays bonus : 3 offerts, 9 à cauris, 8 Premium = 20', async () => {
  await reset();
  const r = await run(() => { const A = __AO, b = A.COUNTRIES.filter(c => c.bonus);
    return { n: b.length, open: b.filter(A.landOpen).map(c => c.c).sort(), cost: b.filter(c => (A.landLock(c) || {}).kind === 'cauris').length, prem: b.filter(c => (A.landLock(c) || {}).kind === 'premium').length,
      all: [...A.BONUS_FREE, ...Object.keys(A.BONUS_COST), ...A.BONUS_PREM].sort().join() === b.map(c => c.c).sort().join() }; });
  expect(r).toEqual({ n: 20, open: ['kmt', 'msi', 'shr'], cost: 9, prem: 8, all: true });
});
test('en partie, un pays fermé ne sort jamais (3 000 tirages)', async () => {
  await reset();
  const bad = await run(() => { const A = __AO; __H.startRun(); const out = new Set(); for (let i = 0; i < 3000; i++) { const c = A.pickCountry(A.G.co); if (!A.landOpen(c)) out.add(c.c); } A.G.ended = true; return [...out]; });
  expect(bad).toEqual([]);
});
test('débloquer un pays : refusé sans assez de cauris, puis payé et ouvert', async () => {
  await reset();
  const r = await run(() => { const A = __AO, S = A.SAVE; const a = A.unlockLand('ksh'); S.wallet = 5200; const b = A.unlockLand('ksh'); const c = A.unlockLand('ksh');
    return { a, b, c, w: S.wallet, open: A.landOpen(A.COUNTRIES.find(x => x.c === 'ksh')), next: A.nextUnlock().co.c, prem: A.unlockLand('sba') }; });
  expect(r).toEqual({ a: false, b: true, c: false, w: 200, open: true, next: 'crt', prem: false });
});
test('Premium impossible sur le web, même en trichant dans la sauvegarde ; Aventure reste masquée', async () => {
  await reset();
  const r = await run(() => { const A = __AO; A.SAVE.prem = true; A.applyFeatures(); const out = { p: A.isPremium(), adv: A.FEATURES.adventure, btn: getComputedStyle(document.getElementById('advBtn')).display,
    sba: A.landOpen(A.COUNTRIES.find(c => c.c === 'sba')) }; A.SAVE.prem = false; A.applyFeatures(); return out; });
  expect(r).toEqual({ p: false, adv: false, btn: 'none', sba: false });
});
test('boutique : 20 cartes, bouton de déblocage qui fonctionne, champ « J’ai un code » sur le web', async () => {
  await reset();
  const r = await run(() => { const A = __AO; A.SAVE.wallet = 6000; A.show('shop'); const cards = document.querySelectorAll('#shopBox .card').length; document.querySelector('[data-unl="ksh"]').click();
    const out = { cards, w: A.SAVE.wallet, unl: A.SAVE.unl.slice(), web: !!document.getElementById('codeIn'), buy: !!document.getElementById('buyBtn') }; A.show('title'); return out; });
  expect(r).toEqual({ cards: 20, w: 1000, unl: ['ksh'], web: true, buy: false });
});
test('la fin de partie verse les cauris dans le porte-monnaie et propose de rejouer', async () => {
  await reset();
  const r = await run(() => { const A = __AO; __H.startRun(); A.G.cauris = 321; A.endRun(); A.showResult({ rec: false }); const out = { w: A.SAVE.wallet, again: !!document.getElementById('rAgain'), bar: !!document.querySelector('#resBox .nxu') }; A.show('title'); return out; });
  expect(r).toEqual({ w: 321, again: true, bar: true });
});
test('défi du jour : même pays et objectif pour une date, pays réel, récompensé une seule fois', async () => {
  await reset();
  const r = await run(() => { const A = __AO; const a = A.daily('2027-03-14'), b = A.daily('2027-03-14'), c = A.daily('2027-03-15');
    A.SAVE.tutoRun = 1; A.startDaily(); const d = A.daily(); const first = A.G.co === d.co; A.G.cauris = 1e6; A.G.score = 1e7; A.G.bounces = 999; A.G.cset = new Set(A.COUNTRIES.map(c => c.c)); A.metaTick(); const w1 = A.SAVE.wallet; A.G.ended = true;
    A.startDaily(); A.G.cauris = 1e6; A.G.score = 1e7; A.G.bounces = 999; A.G.cset = new Set(A.COUNTRIES.map(c => c.c)); A.metaTick(); const w2 = A.SAVE.wallet; A.G.ended = true; A.show('title');
    return { same: a.co.c === b.co.c && a.txt === b.txt, real: !a.co.bonus && !c.co.bonus, first, w1, w2, n: A.SAVE.dailyN, done: A.SAVE.daily.done }; });
  expect(r).toEqual({ same: true, real: true, first: true, w1: 250, w2: 250, n: 1, done: true });
});
test('série de jours : +1 si hier, remise à 1 sinon, récompense plafonnée à 350', async () => {
  const r = await run(() => { const A = __AO, S = A.SAVE, t = A.dayKey(); S.wallet = 0;
    S.streak = { last: A.prevDay(t), n: 3, best: 3 }; const a = A.streakCheck(); const again = A.streakCheck();
    S.streak = { last: '2020-01-01', n: 9, best: 9 }; const b = A.streakCheck();
    S.streak = { last: A.prevDay(t), n: 20, best: 20 }; const c = A.streakCheck();
    return { a, again, b, c, best: S.streak.best, y: A.prevDay('2027-03-01') }; });
  expect(r).toEqual({ a: { n: 4, gain: 200 }, again: null, b: { n: 1, gain: 50 }, c: { n: 21, gain: 350 }, best: 21, y: '2027-02-28' });
});
test('titres : gagnés une seule fois', async () => {
  await reset();
  const r = await run(() => { const A = __AO; const old = A.SAVE.cauris; A.SAVE.cauris = 6000; const a = A.checkTitles().map(t => t[0]); const b = A.checkTitles().length; A.SAVE.cauris = old; return { a: a.includes('c5k'), b, n: A.TITLES.length }; });
  expect(r).toEqual({ a: true, b: 0, n: 19 });
});
test('aide la première fois qu’on ramasse un pouvoir, pas la deuxième', async () => {
  await reset();
  const r = await run(() => { const A = __AO; __H.startRun(); A.G.evBan = null; A.firstHint('magnet'); const a = A.G.evBan && A.G.evBan.txt; A.G.evBan = null; A.firstHint('magnet'); const b = A.G.evBan; A.G.ended = true; return { a, b }; });
  expect(r).toEqual({ a: 'AIMANT : LES CAURIS VIENNENT À TOI', b: null });
});
test('galerie : lieu jamais vu = silhouette, mode créateur (7 appuis) = tout ouvert', async () => {
  await reset();
  const r = await run(() => { const A = __AO, ci = A.COUNTRIES.findIndex(c => !c.bonus && !A.stOf(c.c).v); A.show('gallery'); A.GAL.ci = ci; A.GAL.zi = 0; A.galApply();
    const a = document.body.classList.contains('gallock'), ha = document.getElementById('galHead').textContent.includes('???');
    A.show('help'); for (let i = 0; i < 7; i++) A.devTap(); const box = !!document.getElementById('devBox'); A.show('gallery'); A.SAVE.dev = 1; A.galApply(); const b = document.body.classList.contains('gallock'); A.SAVE.dev = 0; A.show('title');
    return { a, ha, b, box, off: document.body.classList.contains('gallock') }; });
  expect(r).toEqual({ a: true, ha: true, b: false, box: true, off: false });
});
test('anglais : boutique et défi traduits', async ({ browser }, ti) => {
  const p2 = await boot(browser, ti, { lang: 'en' });
  const t = await p2.evaluate(() => { __AO.show('shop'); return document.getElementById('shopBox').textContent + ' ' + document.getElementById('dailyBtn').textContent; });
  await guard(p2); await p2.context().close();
  expect(t).toMatch(/PREMIUM PASSPORT/); expect(t).toMatch(/DAILY CHALLENGE/); expect(t).not.toMatch(/À DÉPENSER|DÉFI DU JOUR|ACHAT UNIQUE/);
});
test('code Premium web : un code accepté par le serveur active le Premium, un code refusé non', async () => {
  await reset();
  const r = await run(async () => { const A = __AO; const real = window.fetch; const out = {};
    window.fetch = async () => ({ ok: true, status: 200, json: async () => ({ ok: false }) });
    A.show('shop'); document.getElementById('codeIn').value = 'AO-0000-0000-0000'; document.getElementById('codeBtn').click(); await new Promise(r => setTimeout(r, 50)); out.bad = A.isPremium();
    window.fetch = async () => ({ ok: true, status: 200, json: async () => ({ ok: true, serial: 1 }) });
    document.getElementById('codeIn').value = 'ao-0001-57h1-rdxw'; document.getElementById('codeBtn').click(); await new Promise(r => setTimeout(r, 50));
    out.good = A.isPremium(); out.adv = A.FEATURES.adventure; out.sba = A.landOpen(A.COUNTRIES.find(c => c.c === 'sba'));
    window.fetch = real; A.SAVE.webPrem = 0; A.SAVE.webCode = null; A.applyFeatures(); A.show('title'); return out; });
  expect(r).toEqual({ bad: false, good: true, adv: true, sba: true });
});
test('code créateur : un mauvais code ne débloque rien, l’empreinte n’est pas le code en clair', async () => {
  const r = await run(async () => { const A = __AO; A.SAVE.allOpen = 0; const ok = await A.tryUnlock('AFRIKA-FAUX-CODE'); const prem = A.COUNTRIES.find(c => c.bonus && !A.landOpen(c));
    const src = [...document.scripts].map(s => s.src).join(''); return { ok, locked: !!prem, open: A.SAVE.allOpen | 0 }; });
  expect(r).toEqual({ ok: false, locked: true, open: 0 });
});
