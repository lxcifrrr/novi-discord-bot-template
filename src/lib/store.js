const fs = require('node:fs');
const path = require('node:path');

// A tiny JSON key-value store with atomic writes: data is written to a
// temporary file and renamed over the original, so a crash or restart
// mid-save can never leave a half-written, corrupted file behind.
class Store {
  constructor(filePath) {
    this.filePath = filePath;
    this.data = {};
    try {
      this.data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch {
      this.data = {};
    }
  }

  get(key, fallback = undefined) {
    return key in this.data ? this.data[key] : fallback;
  }

  set(key, value) {
    this.data[key] = value;
    this.save();
    return value;
  }

  add(key, amount) {
    const next = (this.get(key, 0) || 0) + amount;
    return this.set(key, next);
  }

  save() {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    const tmp = `${this.filePath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(this.data, null, 2));
    fs.renameSync(tmp, this.filePath);
  }
}

module.exports = { Store };
