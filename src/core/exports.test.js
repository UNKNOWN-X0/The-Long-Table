/**
 * Every name a screen imports from the engine exists (#165).
 *
 * The screens are React, which `npm test` does not load, so a name missing
 * from engine.js's exports passed every unit test and only showed up as a
 * blank page in the browser. This reads the imports as text and checks each
 * one against what the engine really exports.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as engine from './engine.js';
import '../testing/ready.js';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const full = path.join(dir, f);
    return statSync(full).isDirectory() ? files(full) : /\.(jsx?|mjs)$/.test(f) ? [full] : [];
  });

test('every name imported from core/engine.js is exported by it', () => {
  const missing = [];
  for (const file of files(src)) {
    const code = readFileSync(file, 'utf8');
    for (const [, names] of code.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"][./]*\/?(?:\.\.\/)*core\/engine\.js['"]/g)) {
      for (const raw of names.split(',')) {
        const name = raw.trim().split(/\s+as\s+/)[0];
        if (name && !(name in engine)) missing.push(`${path.relative(src, file)}: ${name}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});
