// Vercel Function : reçoit le résumé anonyme d'une session (ou un rapport de bug) et t'envoie une notification.
// Canaux (configure au moins un dans Vercel → Settings → Environment Variables) :
//   NTFY_TOPIC (+ NTFY_SERVER, NTFY_TOKEN facultatifs)   → appli ntfy sur ton téléphone
//   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID                  → message Telegram
//   DISCORD_WEBHOOK_URL                                    → salon Discord
// Rien n'est stocké : ni base de données, ni adresse IP.

const MAX_BODY = 16000;
const hits = new Map(); // limite anti-abus (par instance, best effort)

const clean = (v, n = 80) => String(v ?? '').replace(/[\u0000-\u001f<>`*_\[\]]/g, ' ').slice(0, n).trim();
const num = (v, max = 1e9) => { const x = Math.round(Number(v)); return Number.isFinite(x) ? Math.max(0, Math.min(max, x)) : 0; };
const dur = s => { s = num(s, 86400); const m = Math.floor(s / 60); return m ? `${m} min ${String(s % 60).padStart(2, '0')} s` : `${s} s`; };
const fmt = n => num(n).toLocaleString('fr-FR');
const FLAG = cc => /^[A-Z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc].map(c => 0x1f1e6 + c.charCodeAt(0) - 65)) : '🌍';

function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, h = (hits.get(ip) || []).filter(t => now - t < win);
  h.push(now); hits.set(ip, h); if (hits.size > 5000) hits.clear();
  return h.length > 20;
}

function message(b, geo) {
  const runs = Array.isArray(b.runs) ? b.runs.slice(-20) : [];
  const R = runs.filter(r => r && r.m === 'run'), A = runs.filter(r => r && r.m === 'adv');
  const playT = runs.reduce((a, r) => a + num(r && r.t, 86400), 0);
  const L = [];
  const kind = clean(b.kind, 10);
  const title = kind === 'crash' ? '⚠️ Bug détecté — Afrika Odyssey' : kind === 'report' ? '🐞 Rapport de bug — Afrika Odyssey' : '🎮 Nouvelle session — Afrika Odyssey';
  L.push(`📍 ${[geo.city, geo.region].filter(Boolean).join(', ') || 'Lieu inconnu'} ${FLAG(geo.country)} ${geo.country || ''}`.trim());
  L.push(`📱 ${clean(b.dev, 12)} · ${clean(b.br, 12)} · ${clean(b.scr, 12)} · ${clean(b.lang, 3).toUpperCase()} · héros ${b.hero === 'F' ? 'femme' : 'homme'}`);
  L.push(`⏱️ Session ${dur(b.dur)} · en jeu ${dur(playT)}`);
  if (R.length) L.push(`🏃 Runner : ${R.length} partie(s) · meilleur ${fmt(Math.max(...R.map(r => num(r.s))))} pts · jusqu’à ${Math.max(...R.map(r => num(r.n, 999)))} pays · ${fmt(R.reduce((a, r) => a + num(r.c), 0))} cauris`);
  if (A.length) L.push(`🧱 Aventure : ${A.length} partie(s) · monde ${Math.max(...A.map(r => num(r.l, 999) + 1))} atteint · meilleur ${fmt(Math.max(...A.map(r => num(r.s))))} pts`);
  if (!runs.length) L.push('👀 A regardé le menu sans lancer de partie');
  L.push(`🌍 Pays découverts : ${num(b.seen, 999)}/${num(b.tot, 999)} · record ${fmt(b.best)} pts`);
  if (b.perf) L.push(`⚙️ ${num(b.perf.fps, 999)} img/s · pire image ${num(b.perf.worst, 99999)} ms · voix audio ${num(b.perf.voices, 9999)}${b.perf.mem ? ` · ${num(b.perf.mem, 99999)} Mo` : ''}`);
  if (num(b.errs) || num(b.freezes)) L.push(`❗ ${num(b.errs)} erreur(s) · ${num(b.freezes)} gel(s)`);
  const evs = Array.isArray(b.events) ? b.events.slice(-6) : [];
  for (const e of evs) {
    if (!e || typeof e !== 'object') continue;
    const st = e.st && typeof e.st === 'object' ? ` [${clean(e.st.mode, 6)} ${clean(e.st.co, 4)} « ${clean(e.st.pl, 30)} » pays#${num(e.st.n, 999)} voix ${num(e.st.voices, 9999)}]` : '';
    if (e.type === 'error') L.push(`• Erreur ${clean(e.where, 40)} : ${clean(e.msg, 160)}${st}\n  ${clean(e.stack, 260)}`);
    else if (e.type === 'hang' || e.type === 'loop-stopped') L.push(`• Gel (${clean(e.type, 14)}) ${num(e.ms, 999999)} ms${st}`);
    else if (e.type === 'slow') L.push(`• Lent : ${num(e.fps, 999)} img/s, pire ${num(e.worst, 99999)} ms${st}`);
    else if (e.type === 'report') L.push(`• Note du joueur : « ${clean(e.note, 300)} »${st}`);
  }
  L.push(`v${clean(b.v, 12)}`);
  return { title, text: L.join('\n'), urgent: kind !== 'session' };
}

async function notify({ title, text, urgent }) {
  const jobs = [];
  if (!process.env.NTFY_TOPIC && !process.env.TELEGRAM_BOT_TOKEN && !process.env.DISCORD_WEBHOOK_URL) console.warn('[session] aucun canal de notification configuré');
  if (process.env.NTFY_TOPIC) {
    const server = (process.env.NTFY_SERVER || 'https://ntfy.sh').replace(/\/$/, '');
    const headers = { 'Title': title.replace(/[^\x20-\x7e]/g, '').trim() || 'Afrika Odyssey', 'Tags': urgent ? 'warning' : 'video_game', 'Priority': urgent ? '4' : '3' };
    if (process.env.NTFY_TOKEN) headers.Authorization = `Bearer ${process.env.NTFY_TOKEN}`;
    jobs.push(fetch(`${server}/${encodeURIComponent(process.env.NTFY_TOPIC)}`, { method: 'POST', headers, body: `${title}\n${text}` }));
  }
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    jobs.push(fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: `${title}\n${text}`.slice(0, 4000), disable_web_page_preview: true }) }));
  }
  if (process.env.DISCORD_WEBHOOK_URL) {
    jobs.push(fetch(process.env.DISCORD_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: `**${title}**\n${text}`.slice(0, 1900), allowed_mentions: { parse: [] } }) }));
  }
  const out = await Promise.allSettled(jobs);
  for (const r of out) { if (r.status === 'rejected') console.error('[session] envoi échoué :', String(r.reason).slice(0, 200)); else if (r.value && r.value.ok === false) console.error('[session] canal a répondu', r.value.status); }
  return out;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  // GET /api/session : diagnostic (aucun secret révélé) pour vérifier le déploiement et la configuration
  if (req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).send(JSON.stringify({ ok: true, service: 'afrika-odyssey-session',
      canaux: { ntfy: !!process.env.NTFY_TOPIC, telegram: !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID), discord: !!process.env.DISCORD_WEBHOOK_URL },
      commit: String(process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7) || null }));
  }
  if (req.method !== 'POST') return res.status(405).end();
  const ua = String(req.headers['user-agent'] || '');
  if (/bot|crawl|spider|headless|lighthouse|preview/i.test(ua)) return res.status(204).end();
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (limited(ip)) return res.status(429).end();
  let b = req.body;
  try { if (typeof b === 'string') { if (b.length > MAX_BODY) return res.status(413).end(); b = JSON.parse(b); } } catch { return res.status(400).end(); }
  if (!b || typeof b !== 'object' || Array.isArray(b)) return res.status(400).end();
  if (JSON.stringify(b).length > MAX_BODY) return res.status(413).end();
  if (!['session', 'crash', 'report'].includes(b.kind)) return res.status(400).end();
  const h = n => { try { return clean(decodeURIComponent(String(req.headers[n] || '')), 40); } catch { return ''; } };
  const geo = { city: h('x-vercel-ip-city'), region: h('x-vercel-ip-country-region'), country: h('x-vercel-ip-country').toUpperCase() };
  try { await notify(message(b, geo)); } catch { /* on ne bloque jamais le joueur */ }
  return res.status(204).end();
}
