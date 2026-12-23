import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePassword } from '../lib/auth/password.ts';
import { hashPassword, verifyPassword } from '../lib/auth/index.ts';

test('accepts a strong password (latin and cyrillic)', () => {
  assert.deepEqual(validatePassword('Str0ng!pass'), { valid: true });
  assert.deepEqual(validatePassword('Пароль1!ок'), { valid: true });
});

test('reports the first failing rule', () => {
  assert.equal(validatePassword('S0!a').error, 'Мінімум 8 символів');
  assert.equal(validatePassword('str0ng!pass').error, 'Принаймні одна велика літера');
  assert.equal(validatePassword('STR0NG!PASS').error, 'Принаймні одна мала літера');
  assert.equal(validatePassword('Strong!pass').error, 'Принаймні одна цифра');
  assert.equal(validatePassword('Str0ngpass').error, 'Принаймні один спеціальний символ');
});

test('hash round-trip', async () => {
  const hash = await hashPassword('Str0ng!pass');
  assert.ok(await verifyPassword('Str0ng!pass', hash));
  assert.ok(!(await verifyPassword('wrong', hash)));
});
