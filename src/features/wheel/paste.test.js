import test from 'node:test';
import assert from 'node:assert/strict';
import { WHEEL_STORED_MAX } from '../../modes/local/storage.js';
import { pasteRows } from './paste.js';

test('multiline paste splits LF, CRLF, CR and tabs, trims whitespace and keeps commas', () => {
  const text = ' Ann \r\n\n Ben\rCal\tDee, Eli \r \n';
  assert.deepEqual(pasteRows([''], 0, 0, 0, text), {
    rows: ['Ann', 'Ben', 'Cal', 'Dee, Eli'],
    dropped: 0,
  });
});

test('paste without a line break is left to the input', () => {
  for (const text of ['Ann', 'Ann, Ben', 'Ann\tBen', '']) {
    assert.equal(pasteRows([''], 0, 0, 0, text), null);
  }
});

test('paste replaces the selection, joining the row prefix and suffix to the pasted text', () => {
  const rows = [' Keep this ', 'pre-swap-post', '', 'Keep this too'];
  assert.deepEqual(pasteRows(rows, 1, 4, 8, 'Ann\nBen'), {
    rows: [' Keep this ', 'pre-Ann', 'Ben-post', '', 'Keep this too'],
    dropped: 0,
  });
  assert.equal(rows[1], 'pre-swap-post');
});

test('paste drops blank lines and cuts entries to 40 characters without splitting emoji', () => {
  assert.deepEqual(pasteRows([''], 0, 0, 0, `\n ${'🎲'.repeat(41)} \n\t  `), {
    rows: ['🎲'.repeat(40)],
    dropped: 0,
  });
});

test('paste leaves space for existing rows and counts only nonblank overflow', () => {
  const rest = Array.from({ length: WHEEL_STORED_MAX - 2 }, (_, i) => `Keep ${i + 1}`);
  const rows = [...rest.slice(0, 1), '', ...rest.slice(1)];
  assert.deepEqual(pasteRows(rows, 1, 0, 0, 'Ann\nBen\n\nCal\r\tDee'), {
    rows: [...rest.slice(0, 1), 'Ann', 'Ben', ...rest.slice(1)],
    dropped: 2,
  });
});
