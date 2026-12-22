import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

// Against a running LOCAL server: npm run test:smoke -- http://localhost:3003
const origin = new URL(process.argv[2] ?? 'http://localhost:3000');
assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname), 'Use a local test server');
const request = (route, options = {}) => fetch(new URL(route, origin), {
  ...options, signal: AbortSignal.timeout(30000),
});
const routes = ['/', '/profile', '/friends', '/shop', '/settings', '/casual', '/ranked', '/how', '/manifest.webmanifest', '/frog/frog.png', '/frog/frog-map.png', '/frog/frog-classic.png', '/frog/hat-royal.webp', '/frog/robe-royal.webp'];
for (const route of routes) {
  const response = await request(route);
  assert.equal(response.status, 200, route);
  await response.arrayBuffer();
  console.log(`OK ${route}`);
}
const post = (body) => request('/api/game', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});
for (const body of [null, [], {}, { token: randomUUID(), action: { type: 'create' } }, { token: randomUUID(), action: { type: 'settings', code: 'ABCDE', settings: null } }]) {
  const response = await post(body);
  assert.equal(response.status, 400, 'malformed input must not crash the endpoint');
  assert.equal((await response.json()).error, 'error.bad');
}
const tokens = [randomUUID(), randomUUID()];
const profile = { name: 'Smoke Test Frog', language: 'en' };
const act = async (token, action) => {
  const response = await post({ token, action });
  const answer = await response.json();
  assert.equal(response.status, 200, JSON.stringify(answer));
  return answer;
};
const { code } = await act(tokens[0], { type: 'create', profile });
try {
  await act(tokens[0], { type: 'settings', code, settings: { mode: 'duo' } });
  await act(tokens[1], { type: 'join', code, profile });
  const started = await act(tokens[0], { type: 'start', code });
  assert.equal(started.view.phase, 'intro');
  const wait = Math.max(0, started.view.phaseEndsAt - started.view.serverNow + 100);
  await new Promise((resolve) => setTimeout(resolve, wait));
  const locked = await act(tokens[0], { type: 'submit', code, word: 'pizzza', autocorrect: true });
  assert.equal(locked.view.teams[0].yourWord, 'pizza');
  const hidden = await act(tokens[1], { type: 'view', code });
  assert.equal(hidden.view.teams[0].yourWord, null);
  assert.equal(hidden.view.teams[0].attempts.length, 0);
  const revealed = await act(tokens[1], { type: 'submit', code, word: 'pizza' });
  assert.equal(revealed.view.teams[0].attempts[0].jinx, true);
  console.log('OK HTTP multiplayer flow, secret submissions, autocorrection and Jinx');
} finally {
  for (const token of tokens) await post({ token, action: { type: 'leave', code } });
}
console.log('All HTTP smoke checks passed.');
