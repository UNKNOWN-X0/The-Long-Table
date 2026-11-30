/**
 * The double-click launchers. On a Mac (#138, #139), The Long Table.app only
 * carries the icon and opens "Play The Long Table.command" in Terminal. On
 * Windows (#140), "Play The Long Table.bat" makes a shortcut with
 * assets/icon.ico. If a piece goes missing, a double-click quietly does
 * nothing, or shows the plain icon, so check them here.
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

test('the Windows launcher points its shortcut at an icon that exists and is a real .ico', () => {
  const bat = readFileSync(path.join(root, 'Play The Long Table.bat'), 'utf8');
  const icon = bat.match(/IconLocation = '%~dp0([^']+)'/)?.[1];
  assert.ok(icon, 'the .bat sets the shortcut icon');
  const ico = readFileSync(path.join(root, ...icon.split('\\')));
  assert.deepEqual([...ico.subarray(0, 4)], [0, 0, 1, 0], `${icon} starts like an icon file`);
  assert.ok(ico.readUInt16LE(4) >= 4, `${icon} holds several sizes`);
});
