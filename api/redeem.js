// Vercel Function : vérifie un code Premium de la version web.
// Variables : CODE_SECRET (obligatoire, la même que dans GitHub pour générer les codes),
//             CODE_REVOKED (facultatif : numéros de série annulés, séparés par des virgules).
// Rien n'est stocké. Limite anti-abus : 10 essais par 10 minutes et par adresse.
import { checkCode, parseRevoked } from './_codes.js';

const hits = new Map();
function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, h = (hits.get(ip) || []).filter(t => now - t < win);
  h.push(now); hits.set(ip, h); if (hits.size > 5000) hits.clear();
  return h.length > 10;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method === 'GET') return res.status(200).send(JSON.stringify({ ok: true, service: 'redeem', configured: !!process.env.CODE_SECRET }));
  if (req.method !== 'POST') return res.status(405).send(JSON.stringify({ ok: false, error: 'method' }));
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return res.status(429).send(JSON.stringify({ ok: false, error: 'trop d’essais, réessaie dans 10 minutes' }));
  let b = req.body;
  if (typeof b === 'string') { if (b.length > 200) return res.status(413).send(JSON.stringify({ ok: false })); try { b = JSON.parse(b); } catch { return res.status(400).send(JSON.stringify({ ok: false })); } }
  if (!b || typeof b !== 'object' || Array.isArray(b) || typeof b.code !== 'string' || b.code.length > 40) return res.status(400).send(JSON.stringify({ ok: false }));
  const secret = process.env.CODE_SECRET;
  if (!secret) return res.status(503).send(JSON.stringify({ ok: false, error: 'not configured' }));
  const r = checkCode(secret, b.code, parseRevoked(process.env.CODE_REVOKED));
  return res.status(200).send(JSON.stringify(r ? { ok: true, serial: r.serial } : { ok: false }));
}
