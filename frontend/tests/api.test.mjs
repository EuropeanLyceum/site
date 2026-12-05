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

test('getJSONCached shares one request per URL and does not cache failures', async () => {
  const { getJSONCached } = await import('../src/utils/api.js');
  let calls = 0;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    calls++;
    if (url.includes('fail') && calls === 1) throw new Error('offline');
    return { json: async () => ({ url }) };
  };
  try {
    const [a, b] = await Promise.all([getJSONCached('/x'), getJSONCached('/x')]);
    assert.deepEqual(a, { url: '/x' });
    assert.equal(a, b);
    assert.equal(calls, 1);

    calls = 0;
    await assert.rejects(getJSONCached('/fail'));
    await new Promise((r) => setTimeout(r, 0)); // let the cache drop the failed entry
    assert.deepEqual(await getJSONCached('/fail'), { url: '/fail' });
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = realFetch;
  }
});
