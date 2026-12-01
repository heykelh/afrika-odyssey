// Générateur de codes Premium (version web).
//   CODE_SECRET=... node scripts/codes.mjs <nombre> <premier_numéro>
// Exemple : CODE_SECRET=... node scripts/codes.mjs 20 1000  → codes n° 1000 à 1019
// Les codes sont affichés et enregistrés dans out/codes-<date>.csv (dossier ignoré par git).
// Ne réutilise jamais une plage de numéros déjà distribuée (note la dernière utilisée).
import { makeCode, MAX_SERIAL } from '../api/_codes.js';
import { mkdirSync, writeFileSync } from 'node:fs';

const n = Math.max(1, Math.min(500, parseInt(process.argv[2] || '10', 10)));
const from = parseInt(process.argv[3] || '1', 10);
const secret = process.env.CODE_SECRET;
if (!secret) { console.error('CODE_SECRET manquant.'); process.exit(1); }
if (!Number.isInteger(from) || from < 0 || from + n - 1 > MAX_SERIAL) { console.error('Premier numéro invalide (0 à ' + MAX_SERIAL + ').'); process.exit(1); }
const rows = [];
for (let i = 0; i < n; i++) rows.push([from + i, makeCode(secret, from + i)]);
const day = new Date().toISOString().slice(0, 10);
mkdirSync('out', { recursive: true });
const file = `out/codes-${day}-${from}-${from + n - 1}.csv`;
writeFileSync(file, 'numero;code;donne_a;date\n' + rows.map(([s, c]) => `${s};${c};;`).join('\n') + '\n');
for (const [s, c] of rows) console.log(String(s).padStart(7), c);
console.log(`\n${n} codes → ${file}`);
