// 🧪 Tests du build, de la config Vercel et des sources (sécurité, SEO, non-régression).
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..', '..'), DIST = join(ROOT, 'dist');
const read = p => readFileSync(join(ROOT, p), 'utf8');
beforeAll(() => { execSync('node scripts/build.mjs', { cwd: ROOT, stdio: 'ignore' }); });

describe('build de production', () => {
  it('index.html : CSP stricte, aucun script en ligne', () => {
    const h = readFileSync(join(DIST, 'index.html'), 'utf8');
    expect(h).toMatch(/Content-Security-Policy/); expect(h).toMatch(/script-src 'self'/);
    expect(h).not.toMatch(/<script>(?!\s*<\/script>)[^<]+<\/script>/); expect(h).not.toMatch(/on(click|load|error)=/i);
  });
  it('SEO : titre, description, Open Graph, JSON-LD, canonical, langue', () => {
    const h = readFileSync(join(DIST, 'index.html'), 'utf8');
    for (const re of [/<title>[^<]{10,}<\/title>/, /name="description"/, /property="og:title"/, /property="og:image"/, /application\/ld\+json/, /rel="canonical"/, /<html lang="fr"/]) expect(h).toMatch(re);
  });
  it('fichiers référencés présents (JS, manifeste, icônes, polices)', () => {
    const h = readFileSync(join(DIST, 'index.html'), 'utf8');
    for (const [, f] of h.matchAll(/(?:src|href)="([^"#:]+\.(?:js|webmanifest|png|woff2))"/g)) expect(existsSync(join(DIST, f.replace(/^\//, ''))), f).toBe(true);
  });
  it('service worker : précache valide', () => {
    const sw = readFileSync(join(DIST, 'sw.js'), 'utf8'); const files = JSON.parse(sw.match(/const FILES=(\[.*?\]);/)[1]);
    for (const f of files) expect(existsSync(join(DIST, f.replace(/^\.\//, '') || 'index.html')), f).toBe(true);
  });
  it('robots.txt, sitemap.xml, politique de confidentialité', () => { for (const f of ['robots.txt', 'sitemap.xml', 'privacy.html']) expect(existsSync(join(DIST, f)), f).toBe(true); });
  it('le build de production n’expose pas l’API de test', () => { const js = readdirSync(DIST).find(f => /^game\..*\.js$/.test(f)); expect(readFileSync(join(DIST, js), 'utf8')).not.toContain('__AO'); });
  it('taille du jeu raisonnable (< 900 Ko)', () => { const js = readdirSync(DIST).find(f => /^game\..*\.js$/.test(f)); expect(readFileSync(join(DIST, js)).length).toBeLessThan(900_000); });
});

describe('configuration Vercel et sécurité', () => {
  const v = JSON.parse(read('vercel.json')); const all = v.headers.find(h => h.source === '/(.*)').headers.reduce((o, h) => ({ ...o, [h.key]: h.value }), {});
  it('en-têtes de sécurité présents', () => { for (const k of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) expect(all[k], k).toBeTruthy(); });
  it('CSP : pas de unsafe-eval, pas de script externe, objets interdits', () => { const c = all['Content-Security-Policy']; expect(c).not.toMatch(/unsafe-eval/); expect(c).toMatch(/script-src 'self'(;|$)/); expect(c).toMatch(/object-src 'none'/); expect(c).toMatch(/frame-ancestors 'none'/); });
  it('aucun secret dans le dépôt', () => {
    const files = execSync('git ls-files', { cwd: ROOT }).toString().split('\n').filter(Boolean);
    expect(files.filter(f => /\.(jks|keystore|p12|pem)$|\.env$|service-account.*\.json$/i.test(f))).toEqual([]);
    for (const f of files.filter(f => /\.(js|mjs|json|yml|md|html)$/.test(f) && !f.includes('package-lock'))) { const s = read(f); expect(s, f).not.toMatch(/-----BEGIN (RSA |EC )?PRIVATE KEY|ghp_[A-Za-z0-9]{30}|AIza[0-9A-Za-z_-]{30}|xox[bp]-[0-9A-Za-z-]{20}/); }
  });
  it('.gitignore protège clés et secrets', () => { const g = read('.gitignore'); for (const p of ['*.jks', 'node_modules', 'dist']) expect(g).toContain(p); });
});

describe('sources (non-régression)', () => {
  const files = readdirSync(join(ROOT, 'src')).filter(f => f.endsWith('.js') && f !== 'sw.template.js');
  it('aucune fonction déclarée deux fois (la seconde écraserait la première)', () => {
    const seen = {}, dup = [];
    for (const f of files) for (const [, n] of read(`src/${f}`).matchAll(/^function ([A-Za-z_$][\w$]*)\s*\(/gm)) { if (seen[n]) dup.push(`${n} (${seen[n]} et ${f})`); seen[n] = f; }
    expect(dup).toEqual([]);
  });
  it('aucune couleur hexadécimale invalide dans les données', () => {
    const bad = []; for (const f of files) for (const [m] of read(`src/${f}`).matchAll(/'#[0-9a-fA-F]+'/g)) if (![5, 6, 8, 9].includes(m.length)) bad.push(`${f}: ${m}`);
    expect(bad).toEqual([]);
  });
  it('mode AVENTURE désactivé (futur contenu payant) mais toujours présent', () => { const g = read('src/game.js'); expect(g).toMatch(/FEATURES=\{adventure:false\}/); expect(read('src/adv.js')).toMatch(/function startAdv/); });
});
