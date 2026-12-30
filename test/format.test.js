const { test } = require('node:test');
const assert = require('node:assert/strict');
const { formatCoins, capitalise } = require('../src/lib/format');

test('formatCoins adds separators', () => {
  assert.equal(formatCoins(1250), '1,250 coins');
});

test('capitalise uppercases the first letter only', () => {
  assert.equal(capitalise('check your balance'), 'Check your balance');
  assert.equal(capitalise(''), '');
});
