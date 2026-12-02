import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apiUrl, assetUrl, getApiUrl } from '../src/utils/api.js';

test('relative URLs when NEXT_PUBLIC_API_URL is unset', () => {
  delete process.env.NEXT_PUBLIC_API_URL;
  assert.equal(getApiUrl(), '');
  assert.equal(apiUrl('api/news'), '/api/news');
  assert.equal(assetUrl('uploads/a.jpg'), '/uploads/a.jpg');
});

test('base URL is prefixed without double slash', () => {
  process.env.NEXT_PUBLIC_API_URL = 'https://example.org/';
  assert.equal(apiUrl('/api/news'), 'https://example.org/api/news');
  assert.equal(assetUrl('/uploads/a.jpg'), 'https://example.org/uploads/a.jpg');
  delete process.env.NEXT_PUBLIC_API_URL;
});

test('assetUrl keeps absolute and empty values', () => {
  assert.equal(assetUrl('https://cdn.x/a.png'), 'https://cdn.x/a.png');
  assert.equal(assetUrl(''), '');
  assert.equal(assetUrl(null), '');
});
