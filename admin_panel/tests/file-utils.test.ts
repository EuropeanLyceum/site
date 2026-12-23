import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { persistTempFiles } from '../lib/file-utils.ts';

test('moves temp uploads and rewrites nested URLs', async () => {
  const root = mkdtempSync(join(tmpdir(), 'uploads-'));
  mkdirSync(join(root, 'public/files/uploads/temp'), { recursive: true });
  writeFileSync(join(root, 'public/files/uploads/temp/a.webp'), 'x');
  const cwd = process.cwd();
  process.chdir(root);
  try {
    const out = await persistTempFiles({
      title: 'keep me',
      gallery: ['/admin/api/media/temp/a.webp'],
      nested: { photo: '/admin/api/media/temp/missing.webp' },
    });
    assert.equal(out.title, 'keep me');
    assert.deepEqual(out.gallery, ['/admin/api/media/a.webp']);
    assert.equal(out.nested.photo, '/admin/api/media/missing.webp');
    assert.ok(existsSync(join(root, 'public/files/uploads/a.webp')));
    assert.ok(!existsSync(join(root, 'public/files/uploads/temp/a.webp')));
  } finally {
    process.chdir(cwd);
  }
});

test('returns data untouched when there is nothing in temp', async () => {
  const data = { a: 1, b: ['/admin/api/media/x.webp'] };
  assert.equal(await persistTempFiles(data), data);
});

test('resolveUploadPath keeps requests inside the uploads folder', async () => {
  const { resolveUploadPath } = await import('../lib/file-utils.ts');
  const { sep } = await import('node:path');
  const base = join(tmpdir(), 'uploads-base');
  assert.equal(resolveUploadPath(base, ['a.webp']), join(base, 'a.webp'));
  assert.equal(resolveUploadPath(base, ['temp', 'b.webp']), join(base, 'temp', 'b.webp'));
  const evil = [['..', 'package.json'], ['..', '..', '.env'], ['temp', '..', '..', 'x'], ['../../etc/passwd'], ['..' + sep + '..' + sep + '.env'], []];
  for (const segs of evil) {
    assert.equal(resolveUploadPath(base, segs), null, `should reject ${JSON.stringify(segs)}`);
  }
});
