// Run: npm test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bitsPerNumber, pack, unpack } from './codec.js';
import { completedLines } from './lines.js';
import confetti from './node_modules/canvas-confetti/dist/confetti.module.mjs'; // same path as in index.html
import { renderSVG } from './node_modules/uqr/dist/index.mjs'; // same path as in index.html

const board = [0, 1023, ...Array.from({ length: 23 }, (_, i) => i * 41)];
assert.equal(pack(board, 10).length, 42);
assert.deepEqual(unpack(pack(board, 10), 10, 25), board);

for (let bits = 1; bits <= 20; bits++) {
  const numbers = Array.from({ length: 25 }, (_, i) => i % 2 ? 2 ** bits - 1 : 0);
  const string = pack(numbers, bits);
  assert.equal(bitsPerNumber(string, 25), bits);
  assert.deepEqual(unpack(string, bits, 25), numbers);
}

const state = Array.from({ length: 25 }, (_, i) => i % 3 ? 0 : 1);
assert.equal(pack(state, 1).length, 5);
assert.deepEqual(unpack(pack(state, 1), 1, 25), state);

// Pinned so that links already shared keep working
assert.equal(pack([1, 2, 3], 10), 'AEAgD');

assert.equal(unpack('', 10, 25), null);
assert.equal(unpack('A'.repeat(41), 10, 25), null);
assert.equal(unpack('+'.repeat(42), 10, 25), null);

// Links store line numbers, so translations need the same number of lines
const count = file => readFileSync(new URL(`content/${file}.txt`, import.meta.url), 'utf8').split('\n').filter(l => l.trim()).length;
for (const file of ['fields', 'center']) assert.equal(count(`${file}_de`), count(file), `${file}_de.txt line count`);

assert.match(renderSVG('https://example.com/?d=x', { ecc: 'M', border: 4 }), /^<svg.*<\/svg>$/);
assert.equal(typeof confetti, 'function');

const checked = (...fields) => Array.from({ length: 25 }, (_, i) => +fields.includes(i));
assert.deepEqual(completedLines(checked(5, 6, 7, 8, 9), 7), [[5, 6, 7, 8, 9]]);
assert.deepEqual(completedLines(checked(3, 8, 13, 18, 23), 23), [[3, 8, 13, 18, 23]]);
assert.deepEqual(completedLines(checked(5, 6, 7, 8), 7), []);
assert.deepEqual(completedLines(checked(3, 4, 5, 6, 7), 5), []); // wraps around the edge
assert.deepEqual(completedLines(checked(5, 6, 7, 8, 9, 20), 20), []); // finished line elsewhere
assert.equal(completedLines(Array(25).fill(1), 12).length, 4);
assert.equal(completedLines(Array(25).fill(1), 1).length, 2);
console.log('ok');
