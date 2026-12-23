import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blankEnglish, missingTitleError, requiredTitleKey } from '../lib/validation.ts';

test('picks the title field a model has', () => {
  assert.equal(requiredTitleKey(['id', 'titleUk', 'textUk']), 'titleUk');
  assert.equal(requiredTitleKey(['id', 'fullNameUk']), 'fullNameUk');
  assert.equal(requiredTitleKey(['id', 'questionUk', 'answerUk']), 'questionUk');
  assert.equal(requiredTitleKey(['id', 'name', 'phone']), null); // LyceumStats: no rule
});

test('rejects blank titles on create, accepts real ones', () => {
  const f = ['id', 'titleUk'];
  assert.ok(missingTitleError(f, {}));
  assert.ok(missingTitleError(f, { titleUk: '' }));
  assert.ok(missingTitleError(f, { titleUk: '   ' }));
  assert.ok(missingTitleError(f, { titleUk: null }));
  assert.equal(missingTitleError(f, { titleUk: 'Новина' }), null);
  assert.equal(missingTitleError(['id', 'name'], {}), null);
  assert.match(missingTitleError(f, {}, { titleUk: 'Заголовок (UA)' }) || '', /«Заголовок \(UA\)»/);
});

test('blank English text is stored as an empty string', () => {
  const fields = [
    { name: 'fullNameUk', type: 'String' },
    { name: 'fullNameEn', type: 'String' },
    { name: 'positionEn', type: 'String' },
  ];
  // create: missing or null
  assert.deepEqual(blankEnglish(fields, { fullNameUk: 'А' }), { fullNameUk: 'А', fullNameEn: '', positionEn: '' });
  assert.deepEqual(blankEnglish(fields, { fullNameEn: null, positionEn: null }), { fullNameEn: '', positionEn: '' });
  assert.equal(blankEnglish(fields, { fullNameEn: 'A' }).fullNameEn, 'A');
  // update: only what was sent; Ukrainian names are never blanked silently
  assert.deepEqual(blankEnglish(fields, { positionEn: 'x' }, true), { positionEn: 'x' });
  assert.deepEqual(blankEnglish(fields, { fullNameUk: null, fullNameEn: null }, true), { fullNameUk: null, fullNameEn: '' });
});
