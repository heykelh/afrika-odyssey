// 🧪 Intégrité des données : chaque pays, chaque lieu, chaque musique, chaque traduction (1 test par pays).
import { test, expect } from '@playwright/test';
import { boot, guard, ev } from './_helpers.mjs';
import { COUNTRIES } from './_catalog.mjs';

test.describe.configure({ mode: 'default' });
let page;
test.beforeAll(async ({ browser }, ti) => { page = await boot(browser, ti); });
test.afterAll(async () => { await page.context().close(); });
test.afterEach(async () => { await guard(page); });

for (const c of COUNTRIES) {
  test(`données ${c.c} — ${c.n} @chromium-only`, async () => {
    const r = await ev(page, cc => {
      const A = __AO, co = A.BY[cc], bad = [];
      if (!co) return ['pays introuvable'];
      for (const k of ['n', 'cap', 'gn', 'fact']) if (!co[k] || String(co[k]).trim().length < 2) bad.push('champ ' + k);
      if (!Array.isArray(co.items) || co.items.length !== 3) bad.push('3 souvenirs attendus');
      if (!co.out || !co.out.t) bad.push('tenue');
      for (const [k] of co.mon || []) if (!A.MON[k]) bad.push(`monument du pays « ${k} » inexistant`);
      if (!co.m || !co.m.b || !A.SCALES[co.m.sc]) bad.push('musique : tempo/gamme');
      const cols = A.flagCols(cc); if (!cols || !cols.length) bad.push('couleurs du drapeau');
      for (const col of cols || []) if (A.rgbOf(col).some(v => !Number.isFinite(v))) bad.push('couleur illisible ' + col);
      if (co.ch.length < 8) bad.push('moins de 8 lieux');
      co.ch.forEach((h, i) => {
        if (!A.SCN[h.t]) bad.push(`lieu ${i} : type « ${h.t} » inconnu`);
        if (!h.p || !h.txt) bad.push(`lieu ${i} : nom ou texte manquant`);
        for (const [k] of h.mon || []) if (!A.MON[k]) bad.push(`lieu ${i} (${h.p}) : monument « ${k} » inexistant`);
        if (h.sty && !A.STYLES[h.sty]) bad.push(`lieu ${i} : style « ${h.sty} » inexistant`);
        for (const a of h.a || []) if (!A.FAUNA[a] && !A.MOB[a] && !A.faunaImg(a)) bad.push(`lieu ${i} : animal « ${a} » inconnu`);
      });
      const s = A.buildStyle(co, 0, null); if (!s.thA || s.thA.length !== 8 || !s.bars.length) bad.push('composition musicale');
      if (!A.SIG[cc]) bad.push('instruments du pays (SIG)');
      return bad;
    }, c.c);
    expect(r).toEqual([]);
  });
}

test('traductions anglaises : tous les pays et lieux @chromium-only', async ({ browser }, ti) => {
  const p2 = await boot(browser, ti, { lang: 'en' });
  const bad = await ev(p2, () => { const out = []; for (const co of __AO.COUNTRIES) co.ch.forEach((h, i) => { if ((h.txt.match(/\b(les|des|est|une|dans|avec|pour|sur|qui)\b/gi) || []).length >= 3) out.push(`${co.c}#${i} texte FR : ${h.txt.slice(0, 40)}`); }); return out.slice(0, 15); });
  await guard(p2); await p2.context().close();
  expect(bad).toEqual([]);
});
