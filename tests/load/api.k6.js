// ⚡ k6 : test de charge de la version en ligne (pages + API) — sans déclencher de notifications.
// k6 run -e BASE=https://afrika-odyssey.vercel.app tests/load/api.k6.js
import http from 'k6/http';
import { check, sleep } from 'k6';
const BASE = __ENV.BASE || 'https://afrika-odyssey.vercel.app';
export const options = {
  scenarios: { joueurs: { executor: 'ramping-vus', stages: [{ duration: '20s', target: 20 }, { duration: '40s', target: 50 }, { duration: '20s', target: 0 }] } },
  thresholds: { http_req_failed: ['rate<0.02'], 'http_req_duration{type:page}': ['p(95)<1500'], 'http_req_duration{type:api}': ['p(95)<1500'] },
};
export default function () {
  const p = http.get(`${BASE}/`, { tags: { type: 'page' } }); check(p, { 'page 200': r => r.status === 200, 'CSP présente': r => !!r.headers['Content-Security-Policy'] });
  const h = http.get(`${BASE}/api/session`, { tags: { type: 'api' } }); check(h, { 'API en ligne': r => r.status === 200 });
  // corps invalide : doit être refusé proprement (400), jamais 5xx, jamais de notification
  const bad = http.post(`${BASE}/api/session`, JSON.stringify({ kind: 'charge-k6' }), { headers: { 'Content-Type': 'application/json' }, tags: { type: 'api' }, responseCallback: http.expectedStatuses(400, 429) });
  check(bad, { 'invalide refusé': r => r.status === 400 || r.status === 429 });
  sleep(1);
}
