// End-to-end smoke test against a running stack (nginx in front of frontend + admin).
// Run: BASE_URL=http://localhost:8080 node --test tests/
// Read-only for public pages; write probes must be rejected, so nothing is changed.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const BASE = process.env.BASE_URL || 'http://localhost:8080';
const up = await fetch(BASE, { method: 'HEAD' }).then(() => true, () => false);
const opts = { skip: up ? false : `stack not reachable at ${BASE}` };

const PAGES = [
  '/', '/news/', '/teaching-staff/', '/about-lyceum/history/', '/about-lyceum/visiting-card/',
  '/about-lyceum/innovative/', '/features/profile-tests/', '/features/virtual-tour/',
  '/transparency-managment/financial-reports/', '/information-page/parents/',
];

for (const path of PAGES) {
  test(`page ${path} responds 200`, opts, async () => {
    const res = await fetch(BASE + path);
    assert.equal(res.status, 200);
  });
}

// Production nginx only lets whitelisted IPs reach the login page; everyone else gets 403 by design.
test('admin login page is served (200) or blocked by the IP whitelist (403)', opts, async () => {
  const res = await fetch(BASE + '/admin/login');
  assert.ok([200, 403].includes(res.status), `unexpected status ${res.status}`);
});

test('unknown page is 404', opts, async () => {
  assert.equal((await fetch(BASE + '/no-such-page/')).status, 404);
});

test('public content API is readable', opts, async () => {
  const res = await fetch(BASE + '/admin/api/admin/faq');
  assert.equal(res.status, 200);
  assert.ok(Array.isArray((await res.json()).data));
});

test('admin users are not exposed without login', opts, async () => {
  assert.equal((await fetch(BASE + '/admin/api/admin/adminUser')).status, 401);
});

for (const [method, path] of [
  // Non-existent model/ids: if protection ever breaks, these fail without touching real data
  ['POST', '/admin/api/admin/smokeTestNoSuchModel'],
  ['PATCH', '/admin/api/admin/fAQ/999999999'],
  ['DELETE', '/admin/api/admin/fAQ/999999999'],
  ['POST', '/admin/api/upload'],
]) {
  test(`${method} ${path} needs login`, opts, async () => {
    const res = await fetch(BASE + path, { method, headers: { 'Content-Type': 'application/json' }, body: '{}' });
    assert.equal(res.status, 401);
  });
}

test('admin pages redirect to login', opts, async () => {
  const res = await fetch(BASE + '/admin/dashboard', { redirect: 'manual' });
  assert.ok([302, 307].includes(res.status));
  assert.match(res.headers.get('location') || '', /\/admin\/login/);
});
