/**
 * Where the browser sweeps (and the icon tool) get Playwright from (#148).
 *
 * The game itself needs no browser, so Playwright is not a dependency. CI
 * installs it with `npm install --no-save playwright`. Inside the Developer
 * workspace the shared BrowserTests suite already has it, two folders up, and
 * this reads that copy directly. It used to be a symlink in node_modules,
 * which npm quietly pruned, so `npm run verify` skipped all three sweeps.
 *
 * Returns the playwright module, or null when neither copy is there.
 */

import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const SHARED = path.join(root, '..', '..', 'BrowserTests', 'node_modules', 'playwright', 'index.mjs');

export async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    if (!existsSync(SHARED)) return null;
    return import(pathToFileURL(SHARED).href);
  }
}
