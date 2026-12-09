// Assemble le jeu en un site statique (dist/) : HTML + JS empreinté + PWA + SEO.
// Aucune dépendance : Node 22 suffit. Usage : node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEST = process.argv.includes('--test');
const SRC = join(ROOT, 'src'), PUB = join(ROOT, 'public'), OUT = join(ROOT, TEST ? 'dist-test' : 'dist');
const SITE = (process.env.SITE_URL || 'https://afrika-odyssey.vercel.app').replace(/\/$/, '');

// L'ordre compte : données → audio → graphismes → moteur.
const ORDER = ['telemetry.js', 'data.js', 'bonus.js', 'story2.js', 'story.js', 'en1.js', 'en2.js', 'en3.js', 'en4.js', 'en_mon.js', 'i18n.js', 'lieux.js', 'culture.js', 'savoir.js', 'tissus.js', 'flags.js', 'audio.js', 'music.js', 'hero.js', 'pixel.js', 'heropx.js', 'mobs.js',
  'world.js', 'scenes.js', 'decor.js', 'boss.js', 'bosspx.js', 'masks.js', 'ride.js', 'griot.js', 'vies.js', 'pub.js', 'fauna.js', 'game.js', 'adv.js', 'platform.js', 'meta.js'];

const js = "(()=>{'use strict';\n" + ORDER.map(f => `// ---- ${f}\n` + readFileSync(join(SRC, f), 'utf8')).join('\n') + '\n})();\n';
const hash = createHash('sha256').update(js).digest('hex').slice(0, 10);
const jsName = `game.${hash}.js`;
// build de test (npm run build:test) : expose une API interne pour les tests automatiques (jamais en production)
const TEST_HOOK = "window.__AO={get G(){return G},flagCanvas,floatText,heroSprite,SKINS,HAIRS,HAIRCOL,TEES,PANTS,SHOES,TOPS,ACCS,BEARDS,EYES,BASE_OUTFIT,DEFAULT_LOOK,rbUpdate,BOSSES,CULTURE,RIDE,rideFor,showDetail,jarSpawn,jarHit,jarItem,bossPx,BOSSPX,canContinue,adAfterRun,ADS,tryUnlock,landOpen,formUp,formScale,takeHit,loseLife,respawn,blackScreen,fireUpdate,heroName,hostName,SAVOIR,TISSU,fabricCanvas,fabricIcon,getFabric,fabCount,makeQuestion,quizStart,quizUpdate,knowCount,knowTotal,MASKS,maskKey,drawAmb,ambUpdate,rideStart,rideEnd,rideFloor,neighbours,NEIGH,extendPlan,musicFileFor,musicFiles,placeStyleCo,startEvent,CARDS,cultureOf,cardShow,rbStart,BOSS_CO,bidaImg,GAL,galApply,mobKey,pickCountry,landOpen,landLock,unlockLand,nextUnlock,daily,startDaily,streakCheck,checkTitles,TITLES,BONUS_COST,BONUS_FREE,BONUS_PREM,isPremium,applyFeatures,buildShop,metaTick,showResult,placeSeen,devTap,dayKey,prevDay,wallet,firstHint,get SCREEN(){return SCREEN},get paused(){return paused},set paused(v){paused=v},PX,GY,W,NW,NH,SAVE,BY,COUNTRIES,INPUT,FEATURES,startGame,startAdv,newAdv,mkSeg,sceneOf,todScene,getPow,getCoin,getItem,hurt,endRun,switchTo,update,render,updateAdv,renderAdv,heroSprite,mobCanvas,bossImg,BOSSES,MON,MOB,MOBPAL,MOBSETS,FAUNA,faunaImg,SCN,STYLES,LIEUX,flagCols,POW,PWK,CMILE,TOTPL,plCount,rgbOf,hex6,mix,shade,persist,SCALES,SIG,NORM,afrikaCanvas,cauriCanvas,togglePause,EVENTS,startEvent,spawnChunk,TUTO,openTuto,AU,TEL,SPR,telState,telErr,show,stOf,pickCountry,HAIRS,ACCS,TOPS,SKINS,TEES,PANTS,SHOES,EYES,BEARDS,HAIRCOL,auStar,buildStyle};\n";
const jsOut = (TEST ? js.slice(0, js.lastIndexOf('})();')) + TEST_HOOK + '})();\n' : js).replace('__APPVER__', hash);

const FONT_CSS = `@font-face{font-family:"Press Start 2P";font-style:normal;font-display:swap;font-weight:400;src:url(fonts/press-start-2p-latin-400-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Press Start 2P";font-style:normal;font-display:swap;font-weight:400;src:url(fonts/press-start-2p-latin-ext-400-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
`;

// Content-Security-Policy : uniquement des ressources locales, aucun script inline exécutable.
const CSP = ["default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
  "font-src 'self'", "connect-src 'self'", "media-src 'self' blob:", "object-src 'none'", "base-uri 'self'", "form-action 'none'",
  "manifest-src 'self'", "worker-src 'self'"].join('; ');

const DESC = 'Afrika Odyssey : jeu rétro 8-bit gratuit à travers 55 pays d’Afrique et 20 pays bonus. Runner infini de pays en pays à travers des portails magiques, 600+ lieux réels, boss, mondes de nuit, musiques, monuments et tenues traditionnelles.';
const HEAD = `<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="canonical" href="${SITE}/">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="preload" href="fonts/press-start-2p-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Afrika Odyssey">
<meta property="og:title" content="Afrika Odyssey · le tour de l’Afrique en 8-bit">
<meta property="og:description" content="${DESC}">
<meta property="og:url" content="${SITE}/">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Afrika Odyssey">
<meta name="twitter:description" content="${DESC}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'VideoGame', name: 'Afrika Odyssey', url: SITE + '/', description: DESC,
  inLanguage: 'fr', genre: ['Plateforme', 'Runner', 'Rétro'], gamePlatform: ['Web', 'Android'], applicationCategory: 'Game',
  operatingSystem: 'Android, navigateur web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, author: { '@type': 'Person', name: 'heykelh' }
})}</script>`;

const NOSCRIPT = `<noscript><div style="padding:24px;font-family:sans-serif;color:#fff"><h1>Afrika Odyssey</h1><p>${DESC}</p><p>Active JavaScript pour jouer.</p></div></noscript>`;

let html = readFileSync(join(SRC, 'shell.html'), 'utf8');
html = html
  .replace(/<link rel="preconnect"[^\n]*\n/, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^\n]*\n/, '')
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${DESC}">`)
  .replace('<title>Afrika Odyssey</title>', `<title>Afrika Odyssey · le tour de l’Afrique en 8-bit</title>\n${HEAD}`)
  .replace('<style>', '<style>\n' + FONT_CSS)
  .replace(/<script>\s*\/\*JS\*\/\s*<\/script>/, `<script src="${jsName}"></script>`)
  .replace('<body>', '<body>\n' + NOSCRIPT);
if (html.includes('/*JS*/') || html.includes('fonts.googleapis')) throw new Error('shell.html : remplacement incomplet');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(PUB, OUT, { recursive: true });
writeFileSync(join(OUT, jsName), jsOut);
writeFileSync(join(OUT, 'index.html'), html);

// Service worker : précache de tout le site, version = empreinte du code.
const files = [];
const walk = (d, p = '') => { for (const e of readdirSync(d, { withFileTypes: true })) { const rel = p + e.name; if (e.isDirectory()) walk(join(d, e.name), rel + '/'); else files.push(rel); } };
walk(OUT);
const precache = ['./', ...files.filter(f => !/^(sw\.js|robots\.txt|sitemap\.xml|.*\.txt|og-image\.png|store\/)/.test(f) && !f.startsWith('store/'))];
const sw = readFileSync(join(SRC, 'sw.template.js'), 'utf8').replace('__VERSION__', hash).replace('__FILES__', JSON.stringify(precache));
writeFileSync(join(OUT, 'sw.js'), sw);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${SITE}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>\n<url><loc>${SITE}/privacy.html</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`dist/ prêt : ${jsName} (${(js.length / 1024).toFixed(0)} Ko), ${files.length + 2} fichiers`);
