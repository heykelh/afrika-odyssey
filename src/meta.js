// ===================== PROGRESSION : PORTE-MONNAIE, PAYS BONUS, PASSEPORT PREMIUM, DÉFI DU JOUR, SÉRIES, TITRES =====================
// Tout reste sur l'appareil (localStorage).
// Premium : appli Android → Google Play Billing (obligatoire sur le Play Store ; les codes promo Google marchent aussi).
//           site web → code AO-XXXX-XXXX-XXXX vendu par toi, vérifié par /api/redeem (jamais dans l'appli Android : interdit par Google).

// ---------- pays bonus : 3 offerts, 9 à débloquer avec beaucoup de cauris, 8 dans le Passeport Premium ----------
var BONUS_FREE = ['shr', 'msi', 'kmt'];
var BONUS_COST = { ksh: 5000, crt: 6000, aks: 7500, wgd: 9000, mns: 11000, sgh: 13000, gzb: 15000, zul: 18000, ash: 22000 };
var BONUS_PREM = ['kgo', 'dah', 'edo', 'sba', 'pjn', 'sol', 'knb', 'klw'];
var PREM_ID = 'passeport_premium';
var DAILY_REWARD = 250;

var WEB_BUY_URL = ''; // lien de paiement web (ex. Stripe Payment Link) : vide = bouton masqué
function isNative() { return typeof NATIVE !== 'undefined' && !!NATIVE; }
function isPremium() { if (SAVE.allOpen) return true; return isNative() ? !!SAVE.prem : !!(SAVE.webPrem && SAVE.webCode); }
function landOpen(co) {
  if (!co || !co.bonus || SAVE.allOpen) return true;
  if (BONUS_FREE.includes(co.c)) return true;
  if (BONUS_COST[co.c] != null) return (SAVE.unl || []).includes(co.c);
  return isPremium();
}
function landLock(co) { // pourquoi un pays bonus est fermé (pour l'interface)
  if (landOpen(co)) return null;
  return BONUS_COST[co.c] != null ? { kind: 'cauris', cost: BONUS_COST[co.c] } : { kind: 'premium' };
}
function wallet() { return SAVE.wallet | 0; }
function nextUnlock() { // le pays bonus à cauris le moins cher encore fermé
  const l = Object.entries(BONUS_COST).filter(([c]) => !(SAVE.unl || []).includes(c)).sort((a, b) => a[1] - b[1])[0];
  return l ? { co: BY[l[0]], cost: l[1] } : null;
}
function unlockLand(cc) {
  const cost = BONUS_COST[cc];
  if (cost == null || (SAVE.unl || []).includes(cc) || wallet() < cost) return false;
  SAVE.wallet = wallet() - cost; (SAVE.unl = SAVE.unl || []).push(cc); persist(); checkTitles(); return true;
}

// ---------- dates locales ----------
function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function prevDay(k) { const [y, m, d] = k.split('-').map(Number); return dayKey(new Date(y, m - 1, d - 1)); }
function dayHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const fmtN = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// ---------- défi du jour : le même pays et le même objectif pour tout le monde ----------
var DAILY_GOALS = [
  ['cau', [120, 180, 250], 'RAMASSE {n} CAURIS', 'COLLECT {n} COWRIES', () => G.cauris],
  ['pays', [5, 7, 9], 'VISITE {n} PAYS', 'VISIT {n} COUNTRIES', () => G.cset.size],
  ['pts', [15000, 25000, 40000], 'FAIS {n} POINTS', 'SCORE {n} POINTS', () => G.score],
  ['bnc', [6, 10, 14], 'REBONDIS {n} FOIS', 'BOUNCE {n} TIMES', () => G.bounces]];
function daily(k) {
  k = k || dayKey(); const h = dayHash('afrika' + k), real = COUNTRIES.filter(c => !c.bonus);
  const g = DAILY_GOALS[(h >>> 7) % DAILY_GOALS.length], n = g[1][(h >>> 13) % 3];
  const d = SAVE.daily && SAVE.daily.k === k ? SAVE.daily : { k, done: false, best: 0 };
  return { k, co: real[h % real.length], id: g[0], n, fn: g[4], txt: (LANG === 'en' ? g[3] : g[2]).replace('{n}', fmtN(n)), done: d.done, best: d.best };
}
function startDaily() { const d = daily(); SAVE.daily = { k: d.k, done: d.done, best: d.best }; persist(); startGame({ daily: true, first: d.co }); }

// ---------- série de jours : une récompense chaque jour où tu reviens ----------
function streakCheck() {
  const today = dayKey(), s = SAVE.streak || (SAVE.streak = { last: null, n: 0, best: 0 });
  if (s.last === today) return null;
  s.n = s.last === prevDay(today) ? s.n + 1 : 1; s.last = today; s.best = Math.max(s.best || 0, s.n);
  const gain = 50 * Math.min(s.n, 7); SAVE.wallet = wallet() + gain; persist();
  return { n: s.n, gain };
}

// ---------- titres : de vrais objectifs à long terme ----------
var TITLES = [
  ['t5', 'VOYAGEUR', 'TRAVELLER', s => s.tampons >= 5],
  ['t15', 'GLOBE-TROTTEUR', 'GLOBETROTTER', s => s.tampons >= 15],
  ['t30', 'GRIOT DES ROUTES', 'ROAD GRIOT', s => s.tampons >= 30],
  ['t55', 'AMBASSADEUR D’AFRIQUE', 'AMBASSADOR OF AFRICA', s => s.real >= 55],
  ['l100', 'EXPLORATEUR', 'EXPLORER', s => s.lieux >= 100],
  ['l300', 'GRAND EXPLORATEUR', 'GREAT EXPLORER', s => s.lieux >= 300],
  ['lall', 'CARTOGRAPHE DU CONTINENT', 'CONTINENT CARTOGRAPHER', s => s.lieux >= s.tot],
  ['c5k', 'COLLECTIONNEUR DE CAURIS', 'COWRIE COLLECTOR', s => s.cauris >= 5000],
  ['c50k', 'TRÉSORIER DU ROI', 'KING’S TREASURER', s => s.cauris >= 50000],
  ['b1', 'OUVREUR DE ROYAUMES', 'KINGDOM OPENER', s => s.unl >= 1],
  ['b9', 'GARDIEN DES ROYAUMES', 'KEEPER OF KINGDOMS', s => s.unl >= 9],
  ['d7', 'FIDÈLE AU DÉFI', 'CHALLENGE REGULAR', s => s.dailyN >= 7],
  ['d30', 'MAÎTRE DES DÉFIS', 'CHALLENGE MASTER', s => s.dailyN >= 30],
  ['s7', 'UNE SEMAINE DE VOYAGE', 'ONE WEEK ON THE ROAD', s => s.streak >= 7],
  ['s30', 'UN MOIS DE VOYAGE', 'ONE MONTH ON THE ROAD', s => s.streak >= 30],
  ['kank', 'INITIÉ DU KANKOURANG', 'KANKURANG INITIATE', s => s.kank >= 1],
  ['cult10', 'AMI DES CULTURES', 'FRIEND OF CULTURES', s => s.cult >= 10],
  ['bida', 'HÉROS DU WAGADOU', 'HERO OF WAGADU', s => s.bida >= 1],
  ['t75', 'LÉGENDE DU CONTINENT', 'LEGEND OF THE CONTINENT', s => s.tampons >= 75]];
function metaStats() {
  const v = COUNTRIES.filter(c => stOf(c.c).v);
  return { tampons: v.length, real: v.filter(c => !c.bonus).length, lieux: COUNTRIES.reduce((a, c) => a + plCount(stOf(c.c)), 0), tot: TOTPL(),
    cauris: SAVE.cauris | 0, kank: ((SAVE.boss || {}).kank) | 0, bida: ((SAVE.boss || {}).bida) | 0, cult: COUNTRIES.filter(c => stOf(c.c).cult).length, unl: (SAVE.unl || []).length, dailyN: SAVE.dailyN | 0, streak: (SAVE.streak && SAVE.streak.best) | 0 };
}
function titleName(t) { return LANG === 'en' ? t[2] : t[1]; }
function checkTitles() {
  const s = metaStats(), got = SAVE.titles || (SAVE.titles = []), fresh = [];
  for (const t of TITLES) if (!got.includes(t[0]) && t[3](s)) { got.push(t[0]); fresh.push(t); }
  if (fresh.length) persist();
  return fresh;
}
function bestTitle() { const got = SAVE.titles || []; const t = [...TITLES].reverse().find(t => got.includes(t[0])); return t ? titleName(t) : ''; }

// ---------- en partie : défi du jour réussi ? ----------
function metaTick() {
  if (!G || G.mode !== 'run' || !G.daily || G.dailyDone || G.ended) return;
  const d = daily();
  if (d.fn() >= d.n) {
    G.dailyDone = true;
    if (!d.done) { SAVE.wallet = wallet() + DAILY_REWARD; SAVE.dailyN = (SAVE.dailyN | 0) + 1; G.dailyWon = true; }
    SAVE.daily = { k: d.k, done: true, best: Math.max(d.best, G.score) }; persist();
    G.evBan = { t: 0, txt: d.done ? 'DÉFI DU JOUR : ENCORE RÉUSSI !' : 'DÉFI DU JOUR RÉUSSI ! +' + DAILY_REWARD + ' CAURIS' }; sfx('powup');
  }
}
function metaEndRun() { // appelé par endRun()
  SAVE.wallet = wallet() + (G.cauris | 0);
  if (G.daily) { const d = daily(); SAVE.daily = { k: d.k, done: d.done || !!G.dailyDone, best: Math.max(d.best || 0, G.score) }; }
  G.newTitles = checkTitles(); persist();
}

// ---------- aides la première fois qu'on ramasse chaque pouvoir ----------
var POW_HINT = { afrika: 'MAMA AFRIKA : INVINCIBLE 12 S !', magnet: 'AIMANT : LES CAURIS VIENNENT À TOI', shield: 'BOUCLIER : UN COUP GRATUIT', x2: 'SCORE x2 PENDANT 10 S',
  slow: 'RALENTI : TOUT VA MOINS VITE', heart: 'UNE VIE EN PLUS !', fever: 'INVINCIBLE : FONCE !', argent: 'CAURI ARGENTÉ : UNE AURA TE PROTÈGE D’UN COUP', or: 'CAURI DORÉ : PROTECTION + LES CAURIS VIENNENT À TOI', calebasse: 'CALEBASSE : +1 VIE !', wings: 'AILES : SAUTE À L’INFINI', giant: 'GÉANT : ÉCRASE TOUT !', speed: 'SUPER VITESSE !' };
function firstHint(k) {
  const seen = SAVE.hints || (SAVE.hints = []);
  if (!POW_HINT[k] || seen.includes(k) || !G || G.mode === 'demo') return;
  seen.push(k); persist(); G.evBan = { t: 0, txt: POW_HINT[k] };
}

// ---------- Passeport Premium : Google Play Billing (appli Android uniquement) ----------
function billing() { const P = typeof NATIVE !== 'undefined' && NATIVE && window.Capacitor && window.Capacitor.Plugins; return P ? P.NativePurchases : null; }
var PREM_PRICE = null, PREM_BUSY = false;
const premOk = p => p && p.productIdentifier === PREM_ID && (p.purchaseState === 'PURCHASED' || p.purchaseState === '1' || p.purchaseState === 1);
async function premRefresh() {
  const B = billing(); if (!B) return;
  try {
    const { purchases } = await B.getPurchases({ productType: 'inapp' });
    for (const p of purchases || []) if (premOk(p) && p.isAcknowledged === false && p.purchaseToken) { try { await B.acknowledgePurchase({ purchaseToken: p.purchaseToken }); } catch (e) { } } // code promo Google utilisé dans le Play Store
    const ok = (purchases || []).some(premOk);
    if (ok !== !!SAVE.prem) { SAVE.prem = ok; persist(); applyFeatures(); if (SCREEN === 'shop') buildShop(); }
  } catch (e) { if (typeof telErr === 'function') telErr(e, 'billing'); }
  try { if (!PREM_PRICE) { const { products } = await B.getProducts({ productIdentifiers: [PREM_ID], productType: 'inapp' }); if (products && products[0]) PREM_PRICE = products[0].priceString; if (SCREEN === 'shop') buildShop(); } } catch (e) { }
}
async function premBuy() {
  const B = billing(); if (!B || PREM_BUSY) return; PREM_BUSY = true; shopMsg('CONNEXION À GOOGLE PLAY…');
  try {
    const r = await B.purchaseProduct({ productIdentifier: PREM_ID, productType: 'inapp', quantity: 1 });
    if (r && (r.purchaseState === 'PENDING' || r.purchaseState === '2')) shopMsg('PAIEMENT EN ATTENTE : LE PREMIUM S’ACTIVERA DÈS QU’IL SERA VALIDÉ.');
    await premRefresh();
    if (SAVE.prem) { sfx('powup'); shopMsg('MERCI ! PASSEPORT PREMIUM ACTIVÉ'); checkTitles(); }
  } catch (e) { shopMsg(/cancel/i.test(String(e && (e.message || e.code))) ? 'ACHAT ANNULÉ' : 'ACHAT IMPOSSIBLE POUR LE MOMENT'); }
  PREM_BUSY = false; buildShop();
}
async function premRestore() {
  const B = billing(); if (!B) return; shopMsg('RECHERCHE DE TES ACHATS…');
  try { await B.restorePurchases(); } catch (e) { }
  await premRefresh(); shopMsg(SAVE.prem ? 'PASSEPORT PREMIUM RESTAURÉ' : 'AUCUN ACHAT TROUVÉ SUR CE COMPTE GOOGLE'); buildShop();
}

// ---------- version web : code Premium ----------
async function redeemCode(code, silent) {
  try {
    const r = await fetch('api/redeem', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: String(code).slice(0, 40) }) });
    if (r.status === 429) { if (!silent) shopMsg('TROP D’ESSAIS : RÉESSAIE DANS 10 MINUTES'); return null; }
    if (!r.ok) { if (!silent) shopMsg('VÉRIFICATION IMPOSSIBLE POUR LE MOMENT'); return null; }
    const j = await r.json(); return !!j.ok;
  } catch (e) { if (!silent) shopMsg('PAS DE CONNEXION : RÉESSAIE PLUS TARD'); return null; }
}
async function useCode() {
  const el = $('codeIn'); if (!el) return; const code = el.value.trim(); if (!code) return;
  shopMsg('VÉRIFICATION DU CODE…'); const ok = await redeemCode(code);
  if (ok === true) { SAVE.webCode = code.toUpperCase(); SAVE.webPrem = 1; persist(); applyFeatures(); checkTitles(); sfx('powup'); buildShop(); shopMsg('MERCI ! PASSEPORT PREMIUM ACTIVÉ'); }
  else if (ok === false) { sfx('hit'); shopMsg('CODE INCONNU : VÉRIFIE LES LETTRES ET LES CHIFFRES'); }
}
async function webRecheck() { // au démarrage : un code annulé est retiré ; sans réseau, on garde le Premium
  if (isNative() || !SAVE.webCode) return;
  const ok = await redeemCode(SAVE.webCode, true);
  if (ok === false) { SAVE.webPrem = 0; persist(); applyFeatures(); }
}

// ---------- ce que débloque le Premium : le mode Aventure ----------
var TUTO_OBJ_ALL = null;
function applyFeatures() {
  FEATURES.adventure = isPremium();
  if (!TUTO_OBJ_ALL) TUTO_OBJ_ALL = TUTO.obj.slice();
  const on = FEATURES.adventure;
  for (const id of ['advBtn', 'helpAdv']) if ($(id)) $(id).style.display = on ? '' : 'none';
  const tb = document.querySelector('#tutoTabs [data-tt="adv"]'); if (tb) tb.style.display = on ? '' : 'none';
  TUTO.obj = on ? TUTO_OBJ_ALL.slice() : TUTO_OBJ_ALL.filter(e => !['q', 'warpq', 'brick', '🧭', 'drum', '🐪'].includes(e[0]));
  $('tagLine').innerHTML = tr('55 PAYS + 20 PAYS BONUS · 600+ LIEUX') + '<br>' + tr(on ? 'DEUX FAÇONS DE VOYAGER · JAMAIS DEUX FOIS LE MÊME' : 'UN PORTAIL, UN NOUVEAU PAYS · JAMAIS DEUX FOIS LE MÊME');
}

// ---------- rappel du soir (appli Android, désactivé par défaut) ----------
function notif() { const P = typeof NATIVE !== 'undefined' && NATIVE && window.Capacitor && window.Capacitor.Plugins; return P ? P.LocalNotifications : null; }
function remindLabel() { const b = $('remindBtn'); if (b) b.textContent = tr(SAVE.remind ? '🔔 RAPPEL DU SOIR : OUI' : '🔔 RAPPEL DU SOIR : NON'); }
async function toggleRemind() {
  const L = notif(); if (!L) return;
  try {
    if (!SAVE.remind) {
      const p = await L.requestPermissions(); if (p.display !== 'granted') { remindLabel(); return; }
      await L.schedule({ notifications: [{ id: 7001, title: 'Afrika Odyssey', body: LANG === 'en' ? 'Your daily challenge is waiting: a new country to explore!' : 'Ton défi du jour t’attend : un nouveau pays à explorer !',
        schedule: { on: { hour: 18, minute: 30 }, allowWhileIdle: false } }] });
      SAVE.remind = 1;
    } else { await L.cancel({ notifications: [{ id: 7001 }] }); SAVE.remind = 0; }
    persist();
  } catch (e) { if (typeof telErr === 'function') telErr(e, 'remind'); }
  remindLabel();
}

// ---------- mode créateur : 7 appuis sur la version (AIDE) → galerie entièrement ouverte ----------
var DEV_TAPS = 0;
// 7 appuis → un champ « code créateur » apparaît. Le bon code (vérifié par son empreinte SHA-256, jamais écrit en clair) ouvre tout :
// les 20 pays bonus, le Passeport Premium, la galerie. Il marche hors ligne, sur le site comme dans l'appli.
const UNLOCK_H = 'a79eecc515b8e5c5962f97860512c85f5e10d704e81af8b1f9033aa7347e30c6';
async function sha256hex(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function tryUnlock(code) { let h = ''; try { h = await sha256hex(String(code).trim().toUpperCase()); } catch (e) { } if (h !== UNLOCK_H) { sfx('hit'); toast('CODE INCONNU'); return false; }
  SAVE.allOpen = 1; SAVE.dev = 1; persist(); if (typeof applyFeatures === 'function') applyFeatures(); sfx('powup'); toast('TOUS LES PAYS SONT OUVERTS !'); return true; }
function devTap() { if (++DEV_TAPS < 7) return; DEV_TAPS = 0; if ($('devBox')) return; const vt = $('verTxt'); if (!vt) return;
  const d = document.createElement('div'); d.id = 'devBox'; d.className = 'codebox'; d.innerHTML = '<input id="devIn" maxlength="24" placeholder="CODE CRÉATEUR" autocomplete="off" spellcheck="false" aria-label="Code créateur"><button class="btn" id="devBtn">OK</button>';
  vt.after(d); const go = () => tryUnlock($('devIn').value); $('devBtn').onclick = go; $('devIn').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') go(); }; $('devIn').focus(); }
function placeSeen(co, zi) { return !!SAVE.dev || !!(stOf(co.c).pl & (1 << zi)); }

// ---------- petit message en bas de l'écran ----------
function toast(s, ms) {
  let t = $('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = tr(s); t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), ms || 2600);
}

// ---------- écran titre ----------
function metaTitle() {
  const d = daily(), b = $('dailyBtn');
  if (b) b.innerHTML = '★ ' + tr('DÉFI DU JOUR') + `<small class="sub">${esc(d.co.n.toUpperCase())} · ${esc(d.txt)}${d.done ? ' ✓' : ' · +' + DAILY_REWARD + ' 🐚'}</small>`;
  const s = SAVE.streak, w = $('walletTxt');
  if (w) w.innerHTML = `🐚 ${fmtN(wallet())} ${tr('CAURIS')}` + (s && s.n > 1 ? ` · 🔥 ${tr('SÉRIE')} ${s.n} ${tr('JOURS')}` : '') + (bestTitle() ? `<br><span style="color:var(--gold)">${esc(bestTitle())}</span>` : '');
}

// ---------- boutique : Passeport Premium + pays bonus ----------
function shopMsg(s) { const m = $('shopMsg'); if (m) m.textContent = tr(s); }
function buildShop() {
  const box = $('shopBox'); if (!box) return;
  const B = billing(), prem = isPremium(), price = PREM_PRICE || '4,99 €';
  const lands = COUNTRIES.filter(c => c.bonus);
  const card = co => {
    const lk = landLock(co), st = stOf(co.c);
    const state = !lk ? `<span class="ok">${st.v ? tr('OUVERT') + ' · ' + st.v + ' ' + tr('VISITE(S)') : tr('OUVERT')}</span>`
      : lk.kind === 'cauris' ? `<button class="btn ${wallet() >= lk.cost ? 'red' : 'ghost'}" data-unl="${co.c}" ${wallet() >= lk.cost ? '' : 'disabled'}>🔒 ${fmtN(lk.cost)} 🐚</button>`
        : `<span class="pr">★ PREMIUM</span>`;
    return `<div class="card bl${lk ? ' locked' : ''}" data-cc="${co.c}"><div class="fl"></div><div class="nm">${esc(co.n)}</div><small>${esc(co.terr || '')}</small>${state}</div>`;
  };
  box.innerHTML = `
   <p class="wal">🐚 ${fmtN(wallet())} ${tr('CAURIS À DÉPENSER')}</p>
   <div class="offer"><span class="price">${prem ? '✓' : esc(price)}</span><h3>${tr('PASSEPORT PREMIUM · ACHAT UNIQUE')}</h3>
    <ul class="small" style="color:#fcfcfc"><li>${tr('8 pays bonus de légende : Kongo, Dahomey, Bénin-Edo, Saba, Prêtre Jean, Soléya (et son armure solaire), Kanem-Bornou, Kilwa')}</li>
     <li>${tr('Le mode AVENTURE : un vrai jeu de plateforme, 8 lieux par pays, des boss')}</li><li>${tr('Pas de publicité, pas d’abonnement, pour toujours')}</li></ul>
    <div class="btns">${prem ? `<span class="ok">${tr('PASSEPORT PREMIUM ACTIF · MERCI !')}</span>` : B ? `<button class="btn red big" id="buyBtn">${tr('ACHETER')} · ${esc(price)}</button><button class="btn ghost" id="restBtn">${tr('RESTAURER MES ACHATS')}</button>`
      : isNative() ? `<span class="small">${tr('ACHATS INDISPONIBLES POUR LE MOMENT')}</span>`
      : `${WEB_BUY_URL ? `<a class="btn red big" href="${esc(WEB_BUY_URL)}" target="_blank" rel="noopener">${tr('ACHETER')} · ${esc(price)}</a>` : ''}
         <span class="codebox"><input id="codeIn" maxlength="24" placeholder="AO-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false" aria-label="Code Premium"><button class="btn" id="codeBtn">${tr('J’AI UN CODE')}</button></span>`}</div>
    <p class="small" id="shopMsg" style="color:var(--gold)"></p></div>
   <h3 class="lbl">${tr('PAYS BONUS')} · ${lands.filter(landOpen).length}/${lands.length} ${tr('OUVERTS')}</h3>
   <p class="small">${tr('3 offerts, 9 à débloquer avec tes cauris (tu les gagnes en jouant, avec le défi du jour et ta série de jours), 8 dans le Passeport Premium.')}</p>
   <div class="grid">${lands.sort((a, b) => (BONUS_COST[a.c] || (BONUS_FREE.includes(a.c) ? 0 : 1e9)) - (BONUS_COST[b.c] || (BONUS_FREE.includes(b.c) ? 0 : 1e9))).map(card).join('')}</div>`;
  box.querySelectorAll('.card[data-cc]').forEach(el => el.querySelector('.fl').replaceWith(flagCanvas(el.dataset.cc, 48, 32)));
  box.querySelectorAll('[data-unl]').forEach(b => b.onclick = () => { const co = BY[b.dataset.unl]; if (unlockLand(co.c)) { sfx('powup'); buildShop(); toast(tr('PAYS DÉBLOQUÉ : ') + co.n.toUpperCase()); } else sfx('hit'); });
  if ($('buyBtn')) $('buyBtn').onclick = () => { sfx('click'); premBuy(); };
  if ($('restBtn')) $('restBtn').onclick = () => { sfx('click'); premRestore(); };
  if ($('codeBtn')) { $('codeBtn').onclick = () => { sfx('click'); useCode(); }; $('codeIn').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') useCode(); }; }
  trDom(box);
}

// ---------- branchements ----------
function metaOnShow(id) {
  if (id === 'title') metaTitle();
  if (id === 'shop') { buildShop(); premRefresh(); }
  if (id === 'stats') buildTitles();
  if (id === 'help') remindLabel();
}
function buildTitles() {
  const el = $('titleList'); if (!el) return; const got = SAVE.titles || [];
  el.innerHTML = TITLES.map(t => `<span class="tt${got.includes(t[0]) ? ' on' : ''}">${got.includes(t[0]) ? '★' : '☆'} ${esc(titleName(t))}</span>`).join('');
}
(function metaInit() {
  if (SAVE.wallet == null) SAVE.wallet = SAVE.cauris | 0; // les cauris déjà gagnés deviennent dépensables
  if (!SAVE.unl) SAVE.unl = [];
  const st = streakCheck(); checkTitles(); persist();
  applyFeatures();
  const db = $('dailyBtn'); if (db) db.onclick = () => { auResume(); sfx('click'); startDaily(); };
  const rb = $('remindBtn'); if (rb) { if (notif()) { rb.style.display = ''; rb.onclick = () => { sfx('click'); toggleRemind(); }; } else rb.style.display = 'none'; }
  const vt = $('verTxt'); if (vt) vt.addEventListener('click', devTap);
  metaTitle();
  if (st && st.n > 1) setTimeout(() => toast('🔥 ' + tr('SÉRIE') + ' ' + st.n + ' ' + tr('JOURS') + ' · +' + st.gain + ' ' + tr('CAURIS'), 3500), 900);
  else if (st) setTimeout(() => toast(tr('BONUS DU JOUR') + ' : +' + st.gain + ' ' + tr('CAURIS'), 3000), 900);
  META_READY = true;
  premRefresh(); webRecheck();
})();
