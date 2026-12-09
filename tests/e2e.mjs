// Tests automatiques de bout en bout d'Afrika Odyssey (runner + aventure + tous les pays + personnage + bonus).
// Lancer : npm test            (Chromium ; WebKit/iPhone aussi si installé : npx playwright install webkit)
// Options : BROWSERS=chromium,webkit   SOAK=60 (nombre de pays traversés dans le test d'endurance)   CHROME_PATH=/usr/bin/google-chrome
import { chromium, webkit, devices } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), DIR = join(ROOT, 'dist-test');
const SOAK = Number(process.env.SOAK || 40);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = join(DIR, p); if (!f.startsWith(DIR) || !existsSync(f) || statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[extname(f)] || 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise(r => server.listen(0, r));
const URL0 = `http://localhost:${server.address().port}/`;

const results = []; let failed = 0;
async function test(name, fn) {
  const t0 = Date.now();
  try { const info = await fn(); results.push({ name, ok: true, ms: Date.now() - t0, info }); console.log(`  ✅ ${name}${info ? ' — ' + info : ''}`); }
  catch (e) { failed++; results.push({ name, ok: false, ms: Date.now() - t0, error: String(e && e.message || e) }); console.log(`  ❌ ${name}\n     ${String(e && e.message || e).split('\n').join('\n     ')}`); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function assert(c, msg) { if (!c) throw new Error(msg); }

async function suite(bName, launcher, ctxOpts) {
  console.log(`\n=== ${bName} ===`);
  const opts = bName === 'chromium' && process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {};
  if (bName === 'chromium') opts.args = ['--autoplay-policy=no-user-gesture-required'];
  let browser; try { browser = await launcher.launch(opts); } catch (e) { console.log(`  ⚠️ ${bName} indisponible : ${e.message.split('\n')[0]}`); return; }
  for (const lang of ['fr', 'en']) {
    const ctx = await browser.newContext({ ...ctxOpts, locale: lang === 'en' ? 'en-US' : 'fr-FR' });
    const page = await ctx.newPage(); const errors = [];
    page.on('pageerror', e => errors.push(String(e.message)));
    page.on('console', m => { if (m.type() === 'error' && !/favicon|404|Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    let telSeen = 0;
    const noErr = async where => {
      assert(errors.length === 0, `${where} : ${errors.slice(0, 3).join(' || ')}`);
      // erreurs attrapées par le journal de bord (la boucle de jeu les absorbe pour ne jamais geler)
      const te = await page.evaluate(() => window.__AO ? __AO.TEL.log.filter(e => e.type === 'error').map(e => `${e.where}: ${e.msg} ${e.stack || ''} [${e.st ? e.st.co + ' ' + e.st.pl : ''}]`) : []).catch(() => []);
      const fresh = te.slice(telSeen); telSeen = te.length;
      assert(fresh.length === 0, `${where} : ${fresh.slice(0, 2).join(' || ')}`);
    };
    const ev = (f, a) => page.evaluate(f, a);
    const frames = async () => ev(() => window.__frames || 0);
    const P = `[${bName}/${lang}]`;

    await test(`${P} démarrage + écran titre`, async () => {
      await page.goto(URL0); await page.waitForFunction(() => window.__AO && window.__AO.COUNTRIES.length > 70, null, { timeout: 15000 });
      await ev(() => { window.__frames = 0; const f = () => { window.__frames++; requestAnimationFrame(f); }; requestAnimationFrame(f); });
      await sleep(800); await noErr('démarrage');
      return `${await ev(() => __AO.COUNTRIES.length)} destinations, ${await ev(() => __AO.COUNTRIES.reduce((a, c) => a + c.ch.length, 0))} lieux`;
    });

    await test(`${P} tous les lieux de tous les pays (jour + nuit)`, async () => {
      const r = await ev(async () => {
        const A = __AO; A.SAVE.tutoRun = 1; A.startGame(); await new Promise(r => setTimeout(r, 300));
        const G = A.G; let n = 0, bad = [];
        for (const co of A.COUNTRIES) for (let z = 0; z < co.ch.length; z++) for (const tod of ['day', 'night']) {
          try { const sc = A.todScene(A.sceneOf(co, z), tod); G.co = co; G.sc = sc; G.plan[G.pi].sc = sc; G.plan[G.pi].co = co; G.prevSc = null; G.fade = 0; G.lives = 9;
            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); n++; } catch (e) { bad.push(co.c + '#' + z + ':' + e.message); }
        }
        return { n, bad: bad.slice(0, 5) };
      });
      await noErr('rendu des lieux'); assert(r.bad.length === 0, r.bad.join(' | ')); return `${r.n} décors rendus`;
    });

    await test(`${P} runner : endurance sur ${SOAK} pays (portails)`, async () => {
      await ev(() => { const A = __AO; A.G.ended = true; A.SAVE.tutoRun = 1; A.startGame(); });
      await sleep(2500);
      const samples = [];
      for (let i = 0; i < SOAK; i++) {
        const f0 = await frames();
        await ev(() => { const G = __AO.G; G.lives = 9; G.ev = null; const nx = G.plan[G.pi + 1]; if (nx) { G.plan.length = G.pi + 2; G.plan[G.pi].end = G.dist + 100 + 70; nx.start = G.plan[G.pi].end; } });
        await ev(() => { if (__AO.G.p.ground) __AO.INPUT.jump = true; });
        let warped = false; for (let k = 0; k < 40 && !warped; k++) { await sleep(60); warped = await ev(() => !!__AO.G.warp); if (!warped && k % 5 === 4) await ev(() => { if (__AO.G.p.ground) __AO.INPUT.jump = true; }); }
        await sleep(1900);
        const f1 = await frames();
        const s = await ev(() => ({ co: __AO.G.co.c, n: __AO.G.visited ? __AO.G.visited.length : 0, voices: __AO.AU.voices | 0, spr: __AO.SPR.size, parts: __AO.G.parts.length, ents: __AO.G.ents.length, mem: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : 0 }));
        s.fps = Math.round((f1 - f0) / 2.5); samples.push(s);
        assert(f1 > f0 + 10, `la boucle de jeu ne tourne plus au pays n°${i + 1} (${s.co})`);
        await noErr(`pays n°${i + 1} (${s.co})`);
      }
      const last = samples[samples.length - 1], maxV = Math.max(...samples.map(s => s.voices));
      writeFileSync(join(ROOT, 'test-results', `soak-${bName}-${lang}.json`), JSON.stringify(samples, null, 1));
      assert(maxV < 400, `trop de voix audio actives : ${maxV}`);
      return `${samples.length} pays, ${last.n} visités, fps ~${Math.round(samples.reduce((a, s) => a + s.fps, 0) / samples.length)}, voix max ${maxV}, sprites ${last.spr}${last.mem ? `, mémoire ${samples[0].mem}→${last.mem} Mo` : ''}`;
    });

    await test(`${P} runner : 40 s de jeu avec un robot`, async () => {
      await ev(() => { const A = __AO; A.G.ended = true; A.startGame(); });
      const f0 = await frames();
      for (let i = 0; i < 80; i++) { await ev(() => { const G = __AO.G; G.lives = 9; if (G.p.ground && Math.random() < .35) __AO.INPUT.jump = true; }); await sleep(500); }
      await noErr('robot runner'); const f1 = await frames(); assert(f1 > f0 + 200, 'images trop peu nombreuses');
      return `score ${await ev(() => __AO.G.score)}, ${await ev(() => __AO.G.cauris)} cauris`;
    });

    await test(`${P} tous les bonus (dont MAMA AFRIKA) + paliers de cauris`, async () => {
      const r = await ev(async () => {
        const A = __AO, G = A.G; G.lives = 9; if (G.dying) { G.dying = null; A.respawn(false); } const out = [];
        for (const k of ['magnet', 'shield', 'x2', 'slow', 'heart', 'fever', 'wings', 'giant', 'speed', 'afrika']) { A.getPow(k, 100, 100); out.push(k); await new Promise(r => setTimeout(r, 120)); }
        const star = !!A.AU.star; G.pw.afrika = .05; await new Promise(r => setTimeout(r, 400));
        G.cauris = 499; A.getCoin(100, 100); const c500 = G.cmile;
        return { out: out.length, star, starAfter: !!A.AU.star, c500 };
      });
      await noErr('bonus'); assert(r.c500 === 500, 'palier 500 non déclenché'); assert(!r.starAfter, 'la musique MAMA AFRIKA ne s’arrête pas');
      return `${r.out} bonus, musique étoile ${r.star ? 'ok' : 'sans audio'}`;
    });

    await test(`${P} aventure : 12 mondes de suite avec un robot`, async () => {
      await ev(() => { const A = __AO; A.G.ended = true; A.SAVE.tutoAdv = 1; A.startAdv(); });
      await sleep(1500);
      const lv = [];
      for (let w = 0; w < 12; w++) {
        const f0 = await frames();
        await ev(() => { __AO.INPUT.right = true; });
        for (let i = 0; i < 12; i++) { await ev(() => { const G = __AO.G; G.lives = 9; if (Math.random() < .4) { __AO.INPUT.jump = true; __AO.INPUT.jumpHeld = true; } }); await sleep(250); }
        await ev(() => { __AO.INPUT.right = false; });
        const f1 = await frames(); assert(f1 > f0 + 20, `boucle arrêtée au monde ${w + 1}`);
        await noErr(`monde ${w + 1}`);
        lv.push(await ev(() => __AO.G.co.c));
        await ev(() => { const A = __AO; A.newAdv(A.pickCountry(A.G.co), true); A.G.lives = 9; });
        await sleep(400);
      }
      return `mondes : ${lv.join(' ')} (niveau ${await ev(() => __AO.G.levelNo + 1)})`;
    });

    await test(`${P} personnage : 300 combinaisons homme / femme`, async () => {
      const n = await ev(() => { const A = __AO, r = k => Math.floor(Math.random() * k); let n = 0;
        const outs = [{ t: 'base', c: ['#f00', '#0f0', '#00f'], hat: 'none', pat: 'plain', acc: 'none' }, ...A.COUNTRIES.slice(0, 40).map(c => c.out)];
        for (let i = 0; i < 300; i++) { const L = { skin: r(A.SKINS.length), hair: r(A.HAIRS.length), hairCol: r(A.HAIRCOL.length), eyes: r(A.EYES.length), beard: r(A.BEARDS.length), tee: r(A.TEES.length), sex: r(2), top: r(A.TOPS.length), pants: r(A.PANTS.length), shoes: r(A.SHOES.length), acc: r(A.ACCS.length), name: 'T' };
          for (const fr of ['stand', 'jump']) { A.heroSprite(L, outs[i % outs.length], fr); n++; } }
        return n; });
      await noErr('personnage'); return `${n} sprites`;
    });

    await test(`${P} journal de bord : une erreur ne bloque pas le jeu`, async () => {
      const f0 = await frames();
      await ev(() => { const A = __AO; const G = A.G; const orig = G.co; setTimeout(() => { throw new Error('erreur de test volontaire'); }, 0); });
      await sleep(600); const f1 = await frames();
      const st = await ev(() => ({ errs: __AO.TEL.errs, log: __AO.TEL.log.length }));
      errors.length = 0; telSeen = await ev(() => __AO.TEL.log.filter(e => e.type === 'error').length); // on attendait cette erreur
      assert(f1 > f0 + 10, 'le jeu s’est arrêté après une erreur'); assert(st.errs >= 1, 'erreur non journalisée');
      return `${st.errs} erreur(s) journalisée(s), ${st.log} évènements`;
    });
    await ctx.close();
  }
  await browser.close();
}

mkdirSync(join(ROOT, 'test-results'), { recursive: true });
const want = (process.env.BROWSERS || 'chromium,webkit').split(',');
if (want.includes('chromium')) await suite('chromium', chromium, { viewport: { width: 960, height: 540 } });
if (want.includes('webkit')) await suite('webkit', webkit, { ...devices['iPhone 13'] });
server.close();
writeFileSync(join(ROOT, 'test-results', 'report.json'), JSON.stringify(results, null, 1));
console.log(`\n${results.length - failed}/${results.length} tests réussis`);
process.exit(failed ? 1 : 0);
