// Catalogue lu directement dans les sources (au moment où Playwright prépare la liste des tests).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const src = f => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');

// pays et lieux : on exécute les fichiers de données dans un bac à sable
const sandbox = { window: {}, navigator: { language: 'fr' }, localStorage: { getItem: () => null, setItem() {} },
  document: { createElement: () => ({ getContext: () => ({}) }), documentElement: {}, body: {} }, console };
vm.createContext(sandbox);
vm.runInContext(['data.js', 'bonus.js', 'story2.js', 'story.js'].map(src).join('\n;\n') +
  '\n;globalThis.__C = COUNTRIES.map(c => ({ c: c.c, n: c.n, bonus: !!c.bonus, places: c.ch.length }));', sandbox);
export const COUNTRIES = sandbox.__C;

const keys = (file, start, re) => { const s = src(file), i = s.indexOf(start); if (i < 0) return []; const out = []; let m; const body = s.slice(i, s.indexOf('\n};', i) + 3); while ((m = re.exec(body))) out.push(m[1]); return out; };
const monBlocks = f => { const s = src(f), out = []; for (const start of ['const MON={', 'Object.assign(MON,{']) { let i = s.indexOf(start); while (i >= 0) { const end = s.indexOf('\n}', i); out.push(s.slice(i, end)); i = s.indexOf(start, end); } } return out.join('\n'); };
export const MONS = [...new Set(['world.js', 'scenes.js', 'decor.js'].flatMap(f => [...monBlocks(f).matchAll(/^\s?([a-zA-Z0-9]+)\(c,x,g/gm)].map(m => m[1])))];
export const MOBS = [...new Set([...keys('mobs.js', 'const MOB={', /^\s(\w+):\{/gm), ...[...src('boss.js').matchAll(/MOB\.(\w+)=\{/g)].map(m => m[1])])];
export const BOSSES = keys('boss.js', 'const BOSSES={', /^\s(\w+):\{n:/gm);
export const FAUNA = keys('fauna.js', 'const FAUNA={', /^\s(\w+):\{/gm);
