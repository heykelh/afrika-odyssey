// ===================== HÉROS STYLE SNES (24×36 + contour) =====================
// Rendu en couleurs libres (pas de palette NES) : chaque matière a 4 tons (ombre profonde, ombre, base, lumière),
// un contour extérieur sombre, et une séparation automatique quand deux zones voisines ont presque la même couleur
// (barbe noire sur t-shirt noir, cheveux bruns sur peau foncée…).
// Homme et femme ont une silhouette différente : épaules, taille, hanches, cou, mâchoire, yeux, cils, lèvres.
const HXW = 24, HXH = 38, HOY = 2; // 2 lignes de marge en haut pour les chapeaux hauts
const RAMP = new Map();
function rgbHex(h) { h = hex6(h); const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function toHex(r, g, b) { return '#' + ((1 << 24) | (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b)).toString(16).slice(1); }
function hslOf([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
function rgbOfHsl(h, s, l) { const f = (p, q, t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  if (!s) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255]; }
// 4 tons par couleur ; les noirs restent lisibles (plis visibles), les blancs gardent une lumière
function ramp(hex, lo = .17) {
  const rk = hex + lo; if (RAMP.has(rk)) return RAMP.get(rk);
  if (lo < .1) { // cheveux / barbe : reflet discret et froid (jamais orangé), ombres très sombres
    const [h, s, l] = hslOf(rgbHex(hex)), L = Math.min(.88, Math.max(.06, l)), k = L < .3 ? .1 : .2;
    const o = [rgbOfHsl(h, s, L * .45), rgbOfHsl(h, s, L * .72), rgbOfHsl(h, s, L), rgbOfHsl(h, s * .7, L + (1 - L) * k)].map(c => c.map(v => Math.max(0, Math.min(255, Math.round(v)))));
    if (L < .3) o[3] = o[3].map((v, i) => Math.round(v * .75 + [150, 160, 185][i] * .25));
    RAMP.set(rk, o); return o; }
  const [h, s, l] = hslOf(rgbHex(hex)), L = Math.min(.9, Math.max(lo, l));
  const cool = (c, k) => c.map((v, i) => v * (1 - k) + [58, 32, 88][i] * k), warm = (c, k) => c.map((v, i) => v * (1 - k) + [255, 246, 214][i] * k);
  const out = [cool(rgbOfHsl(h, Math.min(1, s * 1.05), L * .46), .22), cool(rgbOfHsl(h, s, L * .72), .1), rgbOfHsl(h, s, L), warm(rgbOfHsl(h, s * .95, L + (1 - L) * .36), .18)]
    .map(c => c.map(v => Math.max(0, Math.min(255, Math.round(v)))));
  RAMP.set(rk, out); return out;
}
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1] * 1.2, a[2] - b[2]);
const luma = c => c[0] * .3 + c[1] * .59 + c[2] * .11;

const SPR = new Map();
function heroSprite(look, o, frame) {
  look = look || DEFAULT_LOOK; o = o || BASE_OUTFIT;
  const key = JSON.stringify(look) + '|' + (o.t + o.c.join() + o.hat + (o.hc || '') + o.pat + o.acc) + '|' + frame;
  if (SPR.has(key)) return SPR.get(key);
  const fem = look.sex === 1, UP = /\+up$/.test(frame); frame = frame.replace('+up', '');
  // ---- tenues adaptées au genre (une robe pour elle, une tunique pour lui ; gele pour elle, fila pour lui)
  let T = o.t, H = o.hat;
  if (!fem && T === 'dress') T = 'tunic';
  if (!fem && H === 'gele') H = 'fila';
  if (fem && (T === 'tunic' || T === 'robe') && o.t !== 'hero') T = T === 'tunic' ? 'kaftan' : 'robe';
  if (fem && T === 'wrap') T = 'wrapdress';
  if (fem && ['fez', 'chechia', 'kufi', 'kofia', 'fila', 'turban', 'tag'].includes(H)) H = 'gele'; // foulard noué pour elle
  const col = o.c, hcol = o.hc || col[2];
  const skin = SKINS[look.skin] || SKINS[3], hc = HAIRCOL[look.hairCol] || HAIRCOL[0], hair = (HAIRS[look.hair] || HAIRS[0])[0];
  const tee = TEES[look.tee] || '#ff6b35', topK = (TOPS[look.top | 0] || TOPS[0])[0], ACC = (ACCS[look.acc | 0] || ACCS[0])[0];
  const headFree = !H || H === 'none';
  const covers = (headFree && ACC === 'foulard') || ['fez', 'chechia', 'turban', 'tag', 'moko', 'gele', 'straw', 'bowler', 'crown', 'kofia', 'fila', 'kufi', 'horn', 'mane', 'visor'].includes(H);
  const pantsC = T === 'hero' ? col[0] : T === 'base' ? (PANTS[look.pants | 0] || '#2058c0') : T === 'suit' ? col[1] : col[1] === '#ffffff' ? '#c8c8c8' : col[1];
  const shoeC = T === 'hero' ? col[1] : T === 'suit' ? '#6a1a1a' : T === 'base' ? (SHOES[look.shoes | 0] || '#e40058') : '#7a4a24';

  // ---- grille : couleur de base, ton (0..3), zone, profondeur
  const G = new Array(HXW * HXH).fill(null); let Z = 0, part = '';
  const L = p => { part = p; Z++; };
  const P = (x, y, w, h, b, t = 2) => { y += HOY; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < HXW && j < HXH) G[j * HXW + i] = { b, t, p: part, z: Z }; };
  const T1 = (x, y, t) => { const g = G[(y + HOY) * HXW + x]; if (g) g.t = t; };
  const PAT = (x, y, w, h, pat, cols, y0, hh) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) P(i, j, 1, 1, patCol(pat, cols, i, j, w, hh || h, y0 == null ? y : y0)); };

  // ---- poses : [hanche x, pied x, levée] pour la jambe arrière et la jambe avant ; bras (balancier)
  const F = { fall: [[9, 8, 1], [12, 14, 0]], tuck: [[9, 11, 4], [12, 14, 4]], slide: [[10, 14, 0], [11, 15, 0]], hurt: [[9, 7, 1], [12, 11, 0]], stand: [[9, 9, 0], [12, 12, 0]], r0: [[9, 6, 1], [12, 15, 0]], r1: [[10, 9, 2], [11, 12, 0]], r2: [[10, 13, 0], [11, 8, 1]], r3: [[10, 11, 0], [11, 10, 2]], jump: [[9, 7, 2], [12, 15, 3]] }[frame] || [[9, 9, 0], [12, 12, 0]];
  const RAISE = UP || ['jump', 'fall', 'hurt'].includes(frame), RAISEB = UP || frame === 'fall' || frame === 'hurt';
  const SW = { stand: 0, r0: 2, r1: 0, r2: -2, r3: 0, jump: 0 }[frame] || 0;
  // lui : jamais de jupe ; ses tenues longues s'arrêtent au-dessus des chevilles et laissent voir le pantalon
  const longSkirt = fem && (['robe', 'dress', 'kaftan', 'wrapdress'].includes(T) || (T === 'base' && topK === 'robe'));
  const AIR = ['jump', 'fall', 'tuck', 'hurt'].includes(frame);
  const skirtEnd = frame === 'tuck' ? 25 : AIR ? 29 : T === 'dress' || (T === 'base' && topK === 'robe') ? 30 : 32; // en l'air, la robe remonte et on voit les jambes

  // ---- silhouette du buste (x début, x fin) par ligne : épaules larges / taille et hanches
  const torso = {};
  // elle : épaules étroites, poitrine, taille fine, hanches ; lui : épaules larges en V
  if (fem) { torso[17] = [8, 14]; torso[18] = [8, 15]; torso[19] = [8, 15]; torso[20] = [9, 14]; torso[21] = [9, 14]; torso[22] = [9, 14]; torso[23] = [8, 15]; torso[24] = [7, 15]; torso[25] = [7, 15]; }
  else { torso[17] = [6, 16]; torso[18] = [6, 16]; for (let y = 19; y <= 22; y++) torso[y] = [7, 15]; torso[23] = [8, 15]; torso[24] = [8, 15]; torso[25] = [8, 15]; }
  const fillTorso = (y0, y1, base, pat, cols) => { for (let y = y0; y <= y1; y++) { const r = torso[y]; if (!r) continue; for (let x = r[0]; x <= r[1]; x++) P(x, y, 1, 1, pat ? patCol(pat, cols, x, y, 9, y1 - y0 + 1, y0) : base); } };
  const skirt = (y0, y1, cols, pat, flare = 1) => { for (let y = y0; y <= y1; y++) { const k = Math.floor((y - y0) / 2) * flare; const x0 = 8 - k, x1 = 15 + k; for (let x = x0; x <= x1; x++) P(x, y, 1, 1, pat ? patCol(pat, cols, x, y, x1 - x0 + 1, y1 - y0 + 1, y0) : cols[0]); } };

  // ===== 1. derrière : cheveux arrière, cape, bras arrière, jambe arrière
  L('hairB');
  if (!covers) {
    if (hair === 'afro') { const R = { 0: [7, 14], 1: [5, 16], 2: [4, 17], 3: [3, 18], 4: [3, 18], 5: [3, 18], 6: [3, 17], 7: [3, 10], 8: [3, 9], 9: [3, 9], 10: [4, 9], 11: [5, 8] };
      for (const y in R) P(R[y][0], +y, R[y][1] - R[y][0] + 1, 1, hc); for (const [x, y] of [[7, 0], [8, 0], [6, 1], [5, 2], [11, 0], [4, 4], [4, 7], [5, 10], [14, 1]]) T1(x, y, 3); for (const [x, y] of [[3, 8], [4, 11], [3, 6]]) T1(x, y, 1); }
    if (hair === 'locks') { for (let i = 0; i < 4; i++) P(4 + i, 8, 1, 12 - (i % 2) * 2, hc, i % 2 ? 1 : 2); }
    if (hair === 'tresses') { for (let i = 0; i < 3; i++) P(5 + i, 9, 1, 11 - i, hc, i % 2 ? 3 : 2); }
    if (hair === 'chignon') { P(4, 2, 5, 4, hc); T1(5, 2, 3); }
    if (hair === 'long') { P(4, 6, 4, 15, hc); P(3, 9, 1, 10, hc, 1); P(5, 20, 3, 1, hc, 1); for (let y = 8; y < 19; y += 3) T1(6, y, 3); }
    if (hair === 'queue') { P(2, 7, 4, 3, hc); P(1, 10, 3, 7, hc); P(2, 17, 1, 2, hc); T1(2, 11, 3); T1(2, 13, 3); }
    if (hair === 'boxbraids') for (let k = 0; k < 5; k++) { const Ln = 15 - (k % 2) * 3; P(3 + k, 7, 1, Ln, hc, k % 2 ? 3 : 2); P(3 + k, 7 + Ln, 1, 1, '#f8b800'); }
    if (hair === 'carre') { P(4, 5, 4, 10, hc); P(5, 14, 3, 1, hc, 1); }
    if (hair === 'nattes') { P(4, 7, 2, 6, hc); T1(4, 9, 3); T1(5, 11, 3); }
    if (hair === 'vanilles') { P(4, 5, 3, 8, hc); for (let y = 6; y < 13; y += 2) T1(5, y, 3); }
  } else if (hair === 'locks' || hair === 'tresses' || hair === 'long' || hair === 'boxbraids') { P(4, 10, 3, 9, hc); }
  if (o.acc === 'cape') { L('cape'); const fl = { stand: 0, r0: 1, r1: 2, r2: 1, r3: 2, jump: 3 }[frame] || 0, cc = col[2]; P(5, 17, 4, 2, cc); P(3 - fl, 19, 5, 5, cc); P(2 - fl, 24, 5, 4, cc); P(1 - fl, 28, 4, 3, cc, 1); }
  // bras arrière (dans l'ombre)
  const sleeveC = T === 'base' ? (topK === 'debardeur' || topK === 'crop' || topK === 'robe' ? null : tee) : (T === 'wrap' || T === 'wrapdress' || T === 'dress') ? null : T === 'hero' ? col[0] : col[0];
  L('armB'); { const ax = (fem ? 6 : 5) - (SW >> 1); if (RAISEB) { const sc = sleeveC || skin; for (const [x, y] of [[ax, 17], [ax, 16], [ax - 1, 15], [ax - 1, 14], [ax - 2, 13]]) P(x, y, 2, 1, y > 15 ? sc : skin, 1); P(ax - 3, 11, 2, 2, skin, 1); } else { if (sleeveC) P(ax, 18, 2, 4, sleeveC, 1); else P(ax, 18, 2, 4, skin, 1); P(ax, 22, 2, 2, skin, 1); P(ax, 24, 2, 1, skin, 1); } }
  // jambes
  // salto : genoux ramenés contre la poitrine (cuisses à l'horizontale, tibias repliés)
  const tuckLeg = back => { const o = back ? -1 : 0, lc = longSkirt ? skin : pantsC; L(back ? 'legB' : 'legF');
    P(11 + o, 22, 6, 3, longSkirt ? col[0] : pantsC, back ? 1 : 2); P(16 + o, 25, 3, 4, lc, back ? 1 : 2);
    L(back ? 'shoeB' : 'shoeF'); P(15 + o, 29, 4, 2, shoeC, back ? 1 : 2); P(14 + o, 30, 1, 1, shoeC, 0); };
  const leg = (l, back) => { if (frame === 'tuck') return tuckLeg(back); const [hx, fx, lift] = l; L(back ? 'legB' : 'legF');
    if (!longSkirt) for (let y = 26; y <= 32 - lift; y++) { const u = (y - 26) / Math.max(1, 6 - lift), x = Math.round(hx + (fx - hx) * u); P(x, y, 3, 1, fem && T === 'base' && topK !== 'robe' ? pantsC : pantsC, back ? 1 : 2); }
    else if (skirtEnd < 32) for (let y = skirtEnd + 1; y <= 32 - lift; y++) { const u = (y - 26) / Math.max(1, 6 - lift), x = Math.round(hx + (fx - hx) * u); P(x + 1, y, 2, 1, skin, back ? 1 : 2); }
    L(back ? 'shoeB' : 'shoeF'); const sy = 33 - lift; P(fx, sy, 4, 2, shoeC, back ? 1 : 2); P(fx, sy + 2, 5, 1, shoeC, 0); T1(fx + 1, sy, back ? 2 : 3); T1(fx + 2, sy, back ? 2 : 3);
    if (T === 'base') { P(fx, sy + 2, 5, 1, '#f0f0f0', back ? 1 : 2); } };
  leg(F[0], true); leg(F[1], false);

  // ===== 2. corps / tenue
  L('body');
  const neckOpen = (w) => { for (let x = 10; x < 10 + w; x++) P(x, 17, 1, 1, skin, 1); };
  if (T === 'base') {
    if (topK === 'robe') { fillTorso(17, 22, tee); skirt(23, skirtEnd, [tee, shade(tee, .35), '#fcfcfc'], 'border'); P(8, 17, 1, 1, skin); P(14, 17, 1, 1, skin); neckOpen(3); }
    else {
      fillTorso(17, topK === 'crop' ? 21 : 25, tee);
      if (topK === 'crop') { for (let y = 22; y <= 24; y++) { const r = torso[y]; P(r[0], y, r[1] - r[0] + 1, 1, skin); } T1(11, 23, 1); }
      if (topK === 'tee') { neckOpen(3); }
      if (topK === 'maillot') { neckOpen(3); P(9, 19, 1, 5, '#fcfcfc'); P(14, 19, 1, 5, '#fcfcfc'); P(11, 20, 2, 3, '#fcfcfc'); T1(11, 22, 1); }
      if (topK === 'debardeur') { const r = torso[17]; P(r[0], 17, 2, 2, skin); P(r[1] - 1, 17, 2, 2, skin); neckOpen(4); }
      if (topK === 'sweat') { L('hood'); P(6, 15, 4, 3, shade(tee, -.2)); L('body'); P(10, 18, 1, 3, '#fcfcfc'); P(12, 18, 1, 3, '#fcfcfc'); P(9, 22, 6, 2, tee, 1); }
      if (topK === 'crop') { neckOpen(3); }
      // ceinture + pantalon (haut des jambes)
      L('pants'); for (let y = 25; y <= 26; y++) { const r = torso[25]; P(r[0], y, r[1] - r[0] + 1, 1, pantsC, y === 25 && topK !== 'crop' ? 1 : 2); }
      if (!fem) P(11, 25, 2, 1, '#d8b040');
    }
  } else if (T === 'robe' && !fem) { // grand boubou / djellaba d'homme : coupe droite, épaules larges, pantalon dessous
    fillTorso(17, 25, null, o.pat, col); PAT(8, 26, 8, 3, o.pat, col, 17, 12); neckOpen(3); L('trim'); P(8, 28, 8, 1, col[1]); L('pants'); P(8, 29, 8, 1, pantsC, 1); }
  else if (T === 'robe') { fillTorso(17, 22, null, o.pat, col); skirt(23, skirtEnd, col, o.pat, 1); neckOpen(3); L('belt'); P(9, 22, 6, 1, col[1]); }
  else if (T === 'kaftan') { fillTorso(17, 22, null, o.pat, col); skirt(23, skirtEnd, col, o.pat, 1); neckOpen(3); L('belt'); P(9, 21, 6, 1, col[1]); }
  else if (T === 'tunic') { fillTorso(17, 25, null, o.pat, col); PAT(8, 26, 8, 1, o.pat, col, 17, 10); neckOpen(3); L('trim'); P(8, 26, 8, 1, col[1]); L('belt'); P(8, 23, 8, 1, shade(col[0], -.35)); }
  else if (T === 'wrap') { fillTorso(17, 25, null, o.pat, col); L('sash'); for (let k = 0; k < 9; k++) P(7 + k, 17 + k, 2, 1, col[1]); L('body'); P(13, 17, 3, 2, skin); P(14, 19, 2, 1, skin); }
  else if (T === 'wrapdress') { fillTorso(17, 21, null, o.pat, col); L('skirt'); skirt(22, skirtEnd, [col[1], col[0], col[2]], o.pat === 'plain' ? 'border' : o.pat, 1); L('knot'); P(13, 22, 2, 2, col[2]); neckOpen(3); }
  else if (T === 'dress') { fillTorso(17, 21, col[0]); L('belt'); P(9, 21, 6, 1, col[1]); L('skirt'); skirt(22, skirtEnd, col, o.pat === 'plain' ? 'border' : o.pat, 1); L('puff'); P(7, 17, 2, 2, col[0], 3); P(14, 17, 2, 2, col[0], 3); neckOpen(3); }
  else if (T === 'cape') { L('pants'); P(8, 24, 8, 3, pantsC); L('body'); for (let y = 16; y <= 27; y++) { const k = Math.floor((y - 16) / 4); PAT(7 - k, y, 9 + k * 2, 1, o.pat, col, 16, 12); } P(11, 17, 2, 1, '#f8d040'); }
  else if (T === 'suit') { fillTorso(17, 25, col[0]); L('shirt'); P(10, 17, 3, 3, '#f8f8f8'); L('tie'); P(11, 18, 1, 6, col[2]); T1(11, 18, 3); L('body'); T1(9, 18, 1); T1(13, 18, 1); P(14, 21, 1, 1, '#f8f8f8'); L('pants'); P(8, 25, 8, 2, pantsC); }
  else if (T === 'hero') { fillTorso(17, 25, col[0]); L('gold'); P(10, 18, 4, 4, col[1]); P(11, 19, 2, 2, '#fc5a30'); P(8, 25, 8, 1, col[1]); P(7, 17, 2, 1, '#e40058'); P(14, 17, 2, 1, '#00a800'); L('pants'); P(8, 26, 8, 1, col[0]); }
  if (fem && (T === 'base' && ['tee', 'maillot', 'sweat'].includes(topK) || T === 'suit' || T === 'kaftan' || T === 'robe' || T === 'dress')) { T1(14, 19, 3); T1(14, 20, 1); T1(15, 19, 3); } // galbe
  // accessoires de tenue
  if (o.acc === 'beads') { L('beads'); const bc = ['#e40058', '#fcfcfc', '#f8b800', '#0078f8']; for (let i = 0; i < 7; i++) P(8 + i, 17 + (i > 1 && i < 5 ? 1 : 0), 1, 1, bc[i % 4]); }
  if (o.acc === 'netela') { L('netela'); P(7, 16, 10, 3, '#f8f8f8'); P(7, 19, 10, 1, col[1]); }
  if (o.acc === 'sash') { L('sash'); P(8, 23, 8, 1, col[1]); }
  if (o.acc === 'drum') { L('drum'); P(1, 20, 5, 7, '#8c5028'); P(1, 20, 5, 1, '#f0d0b0', 3); P(1, 23, 5, 1, '#e40058'); P(1, 26, 5, 1, '#3c2010'); }

  // ===== 3. cou + tête
  L('skin');
  if (fem) P(10, 15, 3, 2, skin, 1); else P(10, 15, 4, 2, skin, 1);
  const head = fem ? { 3: [8, 15], 4: [7, 16], 12: [7, 16], 13: [8, 15], 14: [9, 14] } : { 3: [8, 15], 4: [7, 16], 12: [7, 17], 13: [8, 16], 14: [9, 15] };
  for (let y = 3; y <= 14; y++) { const r = head[y] || [6, 17]; P(r[0], y, r[1] - r[0] + 1, 1, skin); }
  // volume : arrière de la tête dans l'ombre, joue éclairée, nez
  for (let y = 5; y <= 11; y++) T1(6, y, 1); T1(7, 12, 1); T1(8, 13, 1);
  T1(15, 4, 3); T1(16, 5, 3);
  P(18, 9, 1, fem ? 1 : 2, skin); T1(18, 9, 3); if (!fem) T1(18, 10, 2);
  T1(17, 10, 1); T1(18, 10, 1); // ombre sous le nez
  L('ear'); P(9, 8, 2, 3, skin, 2); T1(10, 9, 1);
  if (!fem) { L('jaw'); T1(16, 13, 1); T1(15, 14, 1); }

  // ===== 4. cheveux avant
  L('hair');
  const cap = (y0) => { P(8, y0, 8, 1, hc); P(7, y0 + 1, 10, 1, hc); P(6, y0 + 2, 11, 1, hc); P(6, y0 + 3, 3, 2, hc); T1(10, y0, 3); T1(11, y0, 3); T1(12, y0 + 1, 3); };
  if (!covers) {
    if (['court', 'tresses', 'locks', 'chignon', 'long', 'queue', 'boxbraids', 'carre', 'nattes', 'vanilles'].includes(hair)) cap(2);
    if (hair === 'afro') { P(7, 2, 11, 2, hc); P(6, 4, 3, 2, hc); P(16, 4, 2, 1, hc); T1(9, 2, 3); T1(13, 3, 3); }
    if (hair === 'long' || hair === 'carre') { P(13, 4, 4, 2, hc); P(16, 5, 2, 3, hc); T1(16, 6, 1); }
    if (hair === 'queue') { L('band'); P(5, 8, 1, 2, '#e40058'); }
    if (hair === 'degrade') { P(8, 2, 8, 1, hc); P(7, 3, 10, 1, hc); P(6, 4, 3, 1, hc); for (let y = 5; y <= 8; y++) P(6, y, 2, 1, mix(hc, skin, .45), 2); T1(11, 2, 3); }
    if (hair === 'waves') { cap(2); for (let x = 7; x < 16; x += 2) { T1(x, 3, 3); T1(x + 1, 4, 3); } }
    if (hair === 'vanilles' || hair === 'nattes') for (let x = 8; x < 16; x += 2) { T1(x, 2, 3); T1(x, 3, 1); }
    if (hair === 'bantu') { cap(3); for (const [bx, by] of [[7, 0], [11, 0], [15, 1]]) { P(bx, by, 3, 3, hc); T1(bx, by, 3); } }
    if (hair === 'puffs') { cap(3); P(2, 0, 6, 6, hc); P(15, 0, 6, 5, hc); T1(3, 0, 3); T1(4, 0, 3); T1(16, 0, 3); T1(17, 0, 3); L('band'); P(7, 4, 2, 1, '#e40058'); }
    if (hair === 'crete') { P(9, 0, 5, 4, hc); T1(10, 0, 3); T1(11, 0, 3); P(7, 4, 9, 1, mix(hc, skin, .5)); }
    if (hair === 'chauve') { T1(10, 4, 3); T1(11, 4, 3); }
    if (hair === 'chignon') { P(5, 1, 4, 3, hc); T1(6, 1, 3); }
  }
  // ===== 5. visage
  const e = (EYES[look.eyes] || EYES[0])[0], browC = hair === 'chauve' || covers && H === 'tag' ? '#3c2414' : shade(hc, hc === '#ececec' || hc === '#f0d080' ? -.35 : 0);
  if (H !== 'tag') {
    L('face');
    // sourcils : épais et droits pour lui, fins et arqués pour elle
    if (fem) { P(12, 6, 2, 1, browC, 1); P(16, 6, 1, 1, browC, 1); }
    else { P(12, 7, 3, 1, browC, 0); P(16, 7, 1, 1, browC, 0); P(12, 6, 2, 1, browC, 1); }
    const eyeIris = '#2e1c14', y0 = fem ? 7 : 8;
    if (frame === 'hurt') { P(12, 8, 1, 1, '#201018'); P(13, 9, 1, 1, '#201018'); P(12, 10, 1, 1, '#201018'); P(16, 8, 1, 3, '#201018'); }
    else if (e === 'joie') { P(12, 9, 2, 1, '#201018'); P(12, 8, 1, 1, '#201018'); P(16, 9, 1, 1, '#201018'); }
    else if (e === 'soleil') { L('glasses'); P(11, 8, 7, 2, '#181820', 2); P(9, 8, 2, 1, '#181820', 2); T1(12, 8, 3); T1(16, 8, 3); }
    else {
      // œil proche : blanc + iris ; œil lointain (vue de 3/4) : iris seul ; un espace de peau entre les deux
      L('eye'); P(12, fem ? 8 : 9, 1, fem ? 3 : 2, '#f4f4f4', 2);
      L('iris'); P(13, y0 + (fem ? 1 : 0), 1, 3, eyeIris, 1); P(16, y0 + (fem ? 1 : 0), 1, fem ? 3 : 2, eyeIris, 1); if (fem) { T1(13, 10, 2); T1(16, 10, 2); }
      if (fem) { L('lash'); P(12, 7, 2, 1, '#201018', 1); P(14, 7, 1, 1, '#201018', 1); P(16, 7, 2, 1, '#201018', 1); }
      if (e === 'lunettes') { L('glasses'); P(11, 7, 4, 1, '#202028'); P(11, 8, 1, 3, '#202028'); P(14, 8, 1, 3, '#202028'); P(11, 11, 4, 1, '#202028'); P(15, 7, 3, 1, '#202028'); P(17, 8, 1, 3, '#202028'); P(9, 8, 2, 1, '#202028'); }
    }
    // bouche
    L('mouth');
    if (frame === 'hurt') { P(14, 12, 2, 2, '#3a1418', 1); }
    else if (fem) { P(14, 12, 3, 1, '#c8305a', 2); P(15, 13, 2, 1, '#e8607a', 3); T1(14, 12, 1); L('blush'); P(17, 11, 1, 1, '#f08aa0', 2); }
    else { P(14, 12, 3, 1, shade(skin, -.45), 2); T1(16, 12, 1); }
    // barbe (avec reflets : jamais confondue avec un vêtement de la même couleur)
    const bd = fem ? 0 : (look.beard | 0);
    if (bd) {
      L('beard'); const bc = hc === '#ececec' ? '#d0d0d0' : hc;
      if (bd === 1) { P(8, 12, 2, 2, bc, 1); P(9, 13, 8, 2, bc, 1); P(16, 12, 1, 2, bc, 1); P(14, 11, 3, 1, bc, 1); T1(10, 13, 2); T1(12, 13, 2); T1(14, 13, 2); T1(15, 11, 2); L('mouth'); P(14, 12, 2, 1, shade(skin, -.45)); }
      if (bd === 2) { P(14, 11, 4, 1, bc); T1(15, 11, 3); }
      if (bd === 3) { P(14, 13, 3, 2, bc); P(14, 11, 3, 1, bc); T1(15, 14, 3); }
      if (bd === 4) { const st = mix(bc, skin, .45); for (const [x, y] of [[8, 12], [9, 13], [10, 13], [11, 14], [13, 14], [15, 13], [16, 12], [12, 14], [14, 14]]) P(x, y, 1, 1, st, 2); }
    }
  }
  // ===== 6. accessoires du joueur
  if (ACC === 'boucles') { L('ear2'); P(9, 11, 1, 1, '#f8c830', 3); }
  if (ACC === 'creoles') { L('ear2'); P(8, 11, 1, 2, '#f8c830', 2); P(9, 13, 1, 1, '#f8c830', 3); P(10, 11, 1, 2, '#f8c830', 2); }
  if (ACC === 'collier') { L('neck'); const bc = ['#fcfcfc', '#e40058', '#f8b800', '#0078f8']; for (let i = 0; i < 6; i++) P(9 + i, 17 + (i > 0 && i < 5 ? 1 : 0), 1, 1, bc[i % 4], 2); }
  if (headFree) {
    if (ACC === 'casquette') { L('hat'); P(7, 1, 10, 4, tee); P(15, 4, 6, 1, tee, 1); T1(9, 1, 3); T1(10, 1, 3); P(7, 4, 9, 1, tee, 1); }
    if (ACC === 'bandeau') { L('hat'); P(6, 5, 12, 1, '#e40058'); P(4, 6, 2, 2, '#e40058', 1); }
    if (ACC === 'foulard') { L('hat'); P(8, 0, 8, 1, tee); P(6, 1, 12, 5, tee); P(5, 4, 2, 4, tee, 1); P(7, 3, 10, 1, tee, 1); P(8, 5, 8, 1, '#f8c830'); T1(9, 1, 3); T1(10, 1, 3); }
  }
  // ===== 7. chapeaux de pays
  L('hat');
  if (H === 'fez') { P(8, 0, 7, 5, '#c81830'); T1(9, 0, 3); T1(9, 1, 3); P(7, 1, 1, 4, '#181018'); }
  else if (H === 'chechia') { P(8, 1, 8, 1, '#c81830'); P(7, 2, 10, 3, '#c81830'); T1(9, 2, 3); T1(10, 2, 3); }
  else if (H === 'kufi' || H === 'kofia') { const kc = H === 'kofia' ? '#f8f8f8' : hcol; P(7, 1, 10, 4, kc); P(8, 0, 8, 1, kc); for (let i = 0; i < 5; i++) P(7 + i * 2, 3, 1, 1, H === 'kofia' ? '#e8b020' : shade(kc, -.35)); T1(9, 0, 3); }
  else if (H === 'fila') { P(7, 2, 10, 3, hcol); P(5, 1, 8, 1, hcol); P(4, 0, 5, 1, hcol, 1); T1(9, 2, 3); }
  else if (H === 'turban') { P(6, 0, 12, 5, hcol); P(8, -1, 8, 1, hcol); for (let x = 6; x < 18; x += 3) T1(x, 2, 1); T1(9, 0, 3); T1(10, 1, 3); }
  else if (H === 'tag') { P(5, 1, 13, 14, hcol); P(7, 0, 9, 1, hcol); P(12, 7, 6, 3, skin); L('eye'); P(13, 8, 2, 2, '#fbfbfb'); P(16, 8, 2, 2, '#fbfbfb'); L('iris'); P(14, 8, 1, 2, '#2a1810'); P(17, 8, 1, 2, '#2a1810'); L('hat'); P(5, 12, 13, 1, hcol, 3); }
  else if (H === 'moko') { for (let k = 0; k < 6; k++) P(11 - k, k, 2 + k * 2, 1, k % 2 ? '#c89040' : '#e0b060'); P(2, 6, 20, 1, '#a07030'); }
  else if (H === 'gele') { P(9, -1, 8, 1, hcol); P(6, 0, 13, 5, hcol); P(5, 1, 2, 4, hcol, 1); P(17, 0, 3, 2, hcol, 3); for (let x = 7; x < 18; x += 3) T1(x, 2, 1); T1(9, 0, 3); }
  else if (H === 'straw') { P(2, 5, 20, 1, '#e0b060'); P(7, 1, 10, 4, '#e0b060'); P(7, 4, 10, 1, col[1]); T1(9, 1, 3); }
  else if (H === 'bowler') { P(4, 5, 16, 1, '#202028'); P(7, 1, 10, 4, '#202028'); P(7, 4, 10, 1, col[2]); T1(9, 1, 3); }
  else if (H === 'crown') { P(7, 2, 10, 3, '#f8c020'); P(7, 0, 1, 2, '#f8c020'); P(11, 0, 2, 2, '#f8c020'); P(16, 0, 1, 2, '#f8c020'); P(11, 3, 2, 1, '#e40058'); P(8, 3, 1, 1, '#3cbcfc'); P(15, 3, 1, 1, '#3cbcfc'); }
  else if (H === 'feather') { P(6, 4, 12, 1, hcol); P(8, -1, 1, 5, '#e40058'); P(11, -2, 2, 6, '#fca044'); P(14, -1, 1, 5, '#00a8a8'); }
  else if (H === 'beads') { const bc = ['#e40058', '#fcfcfc', '#f8b800', '#0078f8']; for (let i = 0; i < 11; i++) P(6 + i, 4, 1, 1, bc[i % 4]); P(9, 11, 1, 1, '#f8b800'); }
  else if (H === 'horn') { P(6, 1, 12, 4, hcol); P(2, 0, 5, 2, hcol); P(17, 0, 5, 2, hcol); T1(9, 1, 3); }
  else if (H === 'visor') { const gd = col[1]; P(6, 1, 12, 4, gd); P(8, -1, 1, 2, gd); P(12, -1, 1, 2, gd); P(16, -1, 1, 2, gd); P(11, 0, 3, 1, '#fc5a30'); P(6, 5, 2, 5, gd); L('visorG'); P(12, 7, 7, 2, '#3cbcfc', 2); T1(13, 7, 3); }
  else if (H === 'mane') { const m = '#f0e0a8'; P(4, 0, 15, 4, m); P(3, 4, 4, 16, m); P(16, 4, 3, 7, m); P(5, 4, 12, 1, '#c81830'); }

  // ===== 8. bras avant + main + objets tenus
  L('armF');
  let hx = 15, hy = 24;
  if (T === 'cape') { P(16, 22, 2, 2, skin); hx = 16; hy = 22; }
  else if (frame === 'tuck') { const sc = sleeveC || skin; P(16, 18, 2, 3, sc, 2); P(17, 21, 2, 2, sc, 2); L('handF'); P(18, 23, 2, 2, skin, 2); hx = 18; hy = 23; }
  else if (RAISE) { const sc = sleeveC || skin; for (const [x, y] of [[16, 17], [16, 16], [17, 15], [17, 14], [18, 13]]) P(x, y, 2, 1, y > 15 ? sc : skin, 2); L('handF'); P(19, 11, 2, 2, skin, 2); T1(20, 11, 3); hx = 19; hy = 11; }
  else { const ax = 16 + (SW >> 1); if (sleeveC) { P(ax, 18, 2, 4, sleeveC, 2); T1(ax + 1, 18, 3); } else P(ax, 18, 2, 4, skin, 2); P(ax, 22, 2, 2, skin, 2); L('handF'); P(ax, 24, 2, 1, skin, 2); T1(ax + 1, 24, 3); hx = ax; hy = 24; }
  if (o.acc === 'staff') { L('staff'); P(Math.min(21, hx + 2), Math.max(1, hy - 14), 1, 24, '#8c5028'); }
  if (o.acc === 'cane') { L('cane'); P(hx + 1, hy + 1, 1, 8, '#202020'); P(hx, hy + 1, 2, 1, '#f8c020'); }
  if (o.acc === 'shield') { L('shield'); P(17, 15, 4, 11, '#f4f0e4'); P(17, 15, 2, 11, '#202020'); P(18, 14, 2, 13, '#f4f0e4'); P(18, 14, 1, 13, '#202020'); P(19, 13, 1, 15, '#8c5028'); }

  // salto : la tête rentre vers les genoux (on décale tout le haut de la tête vers l'avant et vers le bas)
  if (frame === 'tuck') { const cut = 15 + HOY; for (let y = cut; y >= 0; y--) for (let x = HXW - 2; x >= 0; x--) { const g = G[y * HXW + x]; if (!g) continue; const ny = y + 3, nx = x + 1; if (ny < HXH) G[ny * HXW + nx] = g; G[y * HXW + x] = null; } }
  // ===== 9. volumes automatiques des vêtements et membres (côté dos sombre, côté face éclairé)
  const AUTO = new Set(['body', 'pants', 'armF', 'armB', 'legF', 'skirt', 'cape', 'hood']);
  for (let y = 0; y < HXH; y++) {
    let x0 = -1, prev = null;
    for (let x = 0; x <= HXW; x++) {
      const g = x < HXW ? G[y * HXW + x] : null, same = g && prev && g.p === prev.p && AUTO.has(g.p);
      if (!same) { if (prev && AUTO.has(prev.p) && x - x0 >= 3) { const a = G[y * HXW + x0], b = G[y * HXW + x - 1]; if (a.t === 2) a.t = 1; if (b.t === 2) b.t = 3; } x0 = x; }
      prev = g;
    }
  }
  // ===== 10. couleurs + séparation des zones voisines trop proches
  const HAIRP = new Set(['hair', 'hairB', 'beard']);
  const C = G.map(g => g ? ramp(g.b, HAIRP.has(g.p) ? .09 : .17)[g.t] : null);
  const GRP = { hairB: 'hair', legF: 'pants', legB: 'pants', shoeB: 'shoe', shoeF: 'shoe' }, grp = p => GRP[p] || p;
  const SEP = new Set(['beard', 'hair', 'hairB', 'body', 'pants', 'hat', 'armF', 'armB', 'legF', 'legB', 'skirt', 'shoeF', 'shoeB', 'cape', 'belt', 'sash', 'hood']);
  const OUT = C.slice();
  for (let y = 0; y < HXH; y++) for (let x = 0; x < HXW; x++) {
    const i = y * HXW + x, g = G[i]; if (!g || !SEP.has(g.p)) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= HXW || Y >= HXH) continue; const n = G[Y * HXW + X];
      if (!n || grp(n.p) === grp(g.p) || n.z < g.z || !SEP.has(n.p)) continue;
      if (dist3(C[i], C[Y * HXW + X]) < 70) { const r = ramp(g.b, HAIRP.has(g.p) ? .09 : .17); OUT[i] = luma(C[Y * HXW + X]) < 60 && luma(C[i]) < 70 ? r[3] : r[0]; break; }
    }
  }
  // ===== 11. image + contour extérieur
  const cv = document.createElement('canvas'); cv.width = HXW + 2; cv.height = HXH + 2;
  const x = cv.getContext('2d'), im = x.createImageData(HXW + 2, HXH + 2), d = im.data;
  const has = (X, Y) => X >= 0 && Y >= 0 && X < HXW && Y < HXH && !!OUT[Y * HXW + X];
  for (let Y = 0; Y < HXH + 2; Y++) for (let X = 0; X < HXW + 2; X++) {
    const sx = X - 1, sy = Y - 1, j = (Y * (HXW + 2) + X) * 4;
    if (has(sx, sy)) { const c = OUT[sy * HXW + sx]; d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = 255; }
    else if (has(sx - 1, sy) || has(sx + 1, sy) || has(sx, sy - 1) || has(sx, sy + 1)) { d[j] = 26; d[j + 1] = 16; d[j + 2] = 24; d[j + 3] = 255; }
  }
  x.putImageData(im, 0, 0);
  if (SPR.size > 360) { for (const v of SPR.values()) { v.width = 0; v.height = 0; } SPR.clear(); }
  SPR.set(key, cv); return cv;
}
