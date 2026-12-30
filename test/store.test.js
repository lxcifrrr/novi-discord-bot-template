const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { Store } = require('../src/lib/store');

test('store saves, reloads, and adds values', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'novi-store-'));
  const file = path.join(dir, 'db.json');
  const store = new Store(file);
  assert.equal(store.get('coins:1', 0), 0);
  assert.equal(store.add('coins:1', 250), 250);
  assert.equal(store.add('coins:1', 50), 300);

  const reloaded = new Store(file);
  assert.equal(reloaded.get('coins:1'), 300);
});
