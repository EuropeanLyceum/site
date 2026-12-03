import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPublicApiRequest } from '../lib/public-api.ts';

test('public site can read its content without login', () => {
  for (const p of ['/admin/api/admin/faq', '/api/admin/pageSection', '/admin/api/admin/lyceumStats/1', '/api/admin/documentReport/', '/admin/api/media/a.webp']) {
    assert.ok(isPublicApiRequest('GET', p), p);
  }
});

test('admin users are never public', () => {
  assert.ok(!isPublicApiRequest('GET', '/admin/api/admin/adminUser'));
  assert.ok(!isPublicApiRequest('GET', '/admin/api/admin/adminuser/1'));
});

test('writes always need login', () => {
  for (const m of ['POST', 'PATCH', 'PUT', 'DELETE']) {
    assert.ok(!isPublicApiRequest(m, '/admin/api/admin/faq'), m);
    assert.ok(!isPublicApiRequest(m, '/admin/api/upload'), m);
  }
});

test('admin-only endpoints are not public', () => {
  assert.ok(!isPublicApiRequest('GET', '/admin/api/admin/options/person'));
  assert.ok(!isPublicApiRequest('GET', '/admin/api/admin/profile'));
  assert.ok(!isPublicApiRequest('GET', '/admin/api/admin/faq/1/extra'));
});
