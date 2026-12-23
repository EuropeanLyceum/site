import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileLabel } from '../src/utils/file.js';
import { getSitePages } from '../src/components/Header/nav.js';

test('file label is the extension, not the MIME name', () => {
  assert.equal(fileLabel({ url: '/uploads/a.docx', nameUk: 'Звіт' }), 'DOCX');
  assert.equal(fileLabel({ url: '/uploads/abc', nameUk: 'Рішення.PDF' }), 'PDF');
  assert.equal(fileLabel({ url: null, nameUk: 'Наказ № 1. Про школу' }), 'FILE');
});

test('every page in the navigation (and sitemap) exists', () => {
  const pages = getSitePages((k) => k, (k) => k);
  assert.ok(pages.length >= 25);
  for (const { href } of pages) {
    assert.ok(['js', 'jsx'].some((ext) => existsSync(new URL(`../src/app${href}/page.${ext}`, import.meta.url))), href);
  }
});
