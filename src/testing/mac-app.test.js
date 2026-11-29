/**
 * The Mac launcher (#138, #139): The Long Table.app only carries the icon and
 * opens "Play The Long Table.command" in Terminal. If any of its pieces goes
 * missing, a double-click does nothing at all, with no message, so check
 * them here.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const contents = path.join(root, 'The Long Table.app', 'Contents');
const plist = readFileSync(path.join(contents, 'Info.plist'), 'utf8');
const value = (key) => plist.match(new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`))?.[1];

test('the app names an executable that exists, can run, and opens the launcher', () => {
  const exe = path.join(contents, 'MacOS', value('CFBundleExecutable'));
  assert.ok(statSync(exe).mode & 0o111, `${exe} must be executable`);
  const launcher = readFileSync(exe, 'utf8').match(/"\$here\/([^"]+\.command)"/)?.[1];
  assert.ok(launcher, 'the executable opens a .command beside the app');
  assert.ok(statSync(path.join(root, launcher)).mode & 0o111, `${launcher} must be executable`);
});

test('the app icon is a real .icns, and the version matches package.json', () => {
  const icns = readFileSync(path.join(contents, 'Resources', `${value('CFBundleIconFile')}.icns`));
  assert.equal(icns.subarray(0, 4).toString('latin1'), 'icns');
  const { version } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(value('CFBundleShortVersionString'), version, 'bump Info.plist with package.json');
});
