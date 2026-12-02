const test = require('node:test');
const assert = require('node:assert');
const { parseLinks } = require('../src/videos');
const commands = require('../src/commands');

test('parseLinks drops blank lines and handles CRLF', () => {
  assert.deepStrictEqual(parseLinks('a\r\n\r\n b \nc\n'), ['a', 'b', 'c']);
});

test('every command has valid slash command data', () => {
  for (const c of commands) {
    assert.ok(c.data.toJSON().name);
    assert.strictEqual(typeof c.execute, 'function');
  }
});
