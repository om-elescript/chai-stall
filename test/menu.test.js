const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('README includes Cutting chai', () => {
  const text = fs.readFileSync('README.md', 'utf8');
  assert.ok(text.includes('Cutting chai'));
});
