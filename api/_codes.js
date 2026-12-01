// Codes Premium (version web) : AO-XXXX-XXXX-XXXX
// 60 bits en base32 Crockford = numéro de série (20 bits) + signature HMAC-SHA256 tronquée (40 bits).
// Sans le secret CODE_SECRET, impossible de fabriquer un code valide ; l'API limite les essais.
// Fichier préfixé par « _ » : Vercel ne l'expose pas comme une route.
import { createHmac, timingSafeEqual } from 'node:crypto';

const A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const SERIAL_BITS = 20n, MAC_BITS = 40n;
export const MAX_SERIAL = (1 << 20) - 1;

function mac(secret, serial) {
  const h = createHmac('sha256', secret).update('AO1:' + serial).digest();
  return BigInt('0x' + h.subarray(0, 5).toString('hex'));
}
function enc(n) { let s = ''; for (let i = 0; i < 12; i++) { s = A[Number(n & 31n)] + s; n >>= 5n; } return s; }
function dec(s) { let n = 0n; for (const ch of s) { const v = A.indexOf(ch); if (v < 0) return null; n = (n << 5n) | BigInt(v); } return n; }

export function makeCode(secret, serial) {
  if (!secret || secret.length < 16) throw new Error('CODE_SECRET manquant ou trop court (16 caractères minimum)');
  if (!Number.isInteger(serial) || serial < 0 || serial > MAX_SERIAL) throw new Error('numéro de série hors limites');
  const s = enc((BigInt(serial) << MAC_BITS) | mac(secret, serial));
  return `AO-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}
// tolère minuscules, espaces, tirets, O/0 et I/L/1 confondus
export function normalize(input) {
  let s = String(input ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  if (s.length === 14 && s.startsWith('A0')) s = s.slice(2);
  return /^[0-9A-HJKMNP-TV-Z]{12}$/.test(s) ? s : null;
}
export function checkCode(secret, input, revoked = []) {
  const s = normalize(input); if (!s || !secret) return null;
  const n = dec(s); if (n == null) return null;
  const serial = Number(n >> MAC_BITS), got = n & ((1n << MAC_BITS) - 1n);
  const a = Buffer.from(got.toString(16).padStart(10, '0'), 'hex'), b = Buffer.from(mac(secret, serial).toString(16).padStart(10, '0'), 'hex');
  if (!timingSafeEqual(a, b)) return null;
  if (revoked.includes(serial)) return null;
  return { serial };
}
export const parseRevoked = v => String(v || '').split(/[\s,;]+/).map(Number).filter(n => Number.isInteger(n) && n >= 0);
