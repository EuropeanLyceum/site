import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missingTitleError, requiredTitleKey } from '../lib/validation.ts';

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
