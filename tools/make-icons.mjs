/**
 * Redraw the home-screen icons from the artwork in public/.
 *
 * Run it with:  npm run icons
 *
 * The PNGs a phone needs are made from `public/icon.svg` and
 * `public/icon-maskable.svg`, which are the real brand mark with its colours
 * written out. Edit those; run this; the PNGs follow. They are checked in
 * rather than built at deploy time, because a home-screen icon is not worth
 * a build step on somebody else's machine — but that means they can go stale
 * if the mark changes and this is not run, so the shapes and sizes are
 * checked by `npm test`.
 *
 * They are rendered in a browser rather than by an image library so they look
 * exactly as the same mark looks in the game: the same engine draws both.
 *
 * On a Mac it also redraws the icon of `The Long Table.app`, the double-click
 * launcher (#139): the mark on macOS's rounded-square grid, packed into an
 * .icns with `iconutil`. Elsewhere that step is skipped with a note. On every
 * system it also writes assets/icon.ico for the Windows launcher's shortcut.
 */

import { readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../src/testing/browser/playwright.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(here, '..', 'public');

/** [source artwork, file to write, pixels square, why it exists] */
const ICONS = [
  ['icon.svg', 'apple-touch-icon.png', 180, 'what iOS puts on a home screen'],
  ['icon.svg', 'icon-192.png', 192, 'Android, and anything reading the manifest'],
  ['icon.svg', 'icon-512.png', 512, 'splash screens, and anywhere large'],
  ['icon-maskable.svg', 'icon-maskable-512.png', 512, 'Android, cropped to the phone’s own shape'],
  ['icon.svg', 'favicon-32.png', 32, 'browsers that will not take an SVG'],
];

let chromium;
const playwright = await loadPlaywright();
if (playwright) ({ chromium } = playwright);
else {
  console.error(
    'Redrawing the icons needs a browser, which the game itself does not:\n' +
      '  npm install --no-save playwright && npx playwright install chromium\n' +
      'The icons already in public/ are fine until the mark changes.',
  );
  process.exit(1);
}

for (const [source] of ICONS) {
  if (!existsSync(path.join(PUBLIC, source))) {
    console.error(`Missing artwork: public/${source}`);
    process.exit(1);
  }
}

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined,
  args: ['--no-sandbox'],
});

for (const [source, file, size, why] of ICONS) {
  const svg = readFileSync(path.join(PUBLIC, source), 'utf8');
  const ctx = await browser.newContext({
    viewport: { width: size, height: size },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await page.setContent(
    `<!doctype html><style>html,body{margin:0;padding:0}` +
      `svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
  );
  await page.waitForTimeout(120);
  writeFileSync(path.join(PUBLIC, file), await page.screenshot());
  console.log(`  ${file.padEnd(24)} ${String(size).padStart(3)}²  ${why}`);
  await ctx.close();
}

// The Mac launcher's icon. macOS draws app icons on a 1024 grid with the
// artwork in an 824 rounded square (185 radius) and a soft shadow, so the
// mark sits at the same size as every other app in the Dock.
const APP_ICON = path.join(here, '..', 'The Long Table.app', 'Contents', 'Resources', 'AppIcon.icns');
if (process.platform === 'darwin') {
  const svg = readFileSync(path.join(PUBLIC, 'icon.svg'), 'utf8');
  const ctx = await browser.newContext({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.setContent(
    `<!doctype html><style>html,body{margin:0;width:1024px;height:1024px;background:transparent}` +
      `body{display:grid;place-items:center}` +
      `div{width:824px;height:824px;border-radius:185px;overflow:hidden;box-shadow:0 12px 28px rgba(0,0,0,.28)}` +
      `svg{display:block;width:100%;height:100%}</style><div>${svg}</div>`,
  );
  await page.waitForTimeout(120);
  const work = mkdtempSync(path.join(os.tmpdir(), 'long-table-icon-'));
  const big = path.join(work, 'icon-1024.png');
  writeFileSync(big, await page.screenshot({ omitBackground: true }));
  await ctx.close();
  const set = path.join(work, 'AppIcon.iconset');
  mkdirSync(set);
  for (const size of [16, 32, 128, 256, 512]) {
    for (const [scale, suffix] of [[1, ''], [2, '@2x']]) {
      const px = String(size * scale);
      execFileSync('sips', ['-z', px, px, big, '--out', path.join(set, `icon_${size}x${size}${suffix}.png`)], { stdio: 'ignore' });
    }
  }
  execFileSync('iconutil', ['-c', 'icns', set, '-o', APP_ICON]);
  rmSync(work, { recursive: true, force: true });
  console.log(`  ${'AppIcon.icns'.padEnd(24)} Mac  The Long Table.app, the double-click launcher`);
} else {
  console.log('  AppIcon.icns             skipped: making an .icns needs macOS (iconutil)');
}

// The Windows launcher's icon (#140). "Play The Long Table.bat" makes a
// shortcut beside itself that shows it, because a .bat cannot carry an icon.
// An .ico is a small header and a list of PNGs, so it is written here directly
// and works on any system. Small sizes fill the square: a Mac-style margin and
// shadow would leave a 16px icon mostly empty.
const ICO = path.join(here, '..', 'assets', 'icon.ico');
{
  const svg = readFileSync(path.join(PUBLIC, 'icon.svg'), 'utf8');
  const images = [];
  for (const size of [16, 24, 32, 48, 64, 256]) {
    const ctx = await browser.newContext({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.setContent(
      `<!doctype html><style>html,body{margin:0;background:transparent}` +
        `div{width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.18)}px;overflow:hidden}` +
        `svg{display:block;width:100%;height:100%}</style><div>${svg}</div>`,
    );
    await page.waitForTimeout(80);
    images.push([size, await page.screenshot({ omitBackground: true })]);
    await ctx.close();
  }
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(0, 0); // reserved
  head.writeUInt16LE(1, 2); // 1 = icon
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(([size, png], i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, at); // 0 means 256
    head.writeUInt8(size >= 256 ? 0 : size, at + 1);
    head.writeUInt16LE(1, at + 4); // colour planes
    head.writeUInt16LE(32, at + 6); // bits per pixel
    head.writeUInt32LE(png.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  writeFileSync(ICO, Buffer.concat([head, ...images.map(([, png]) => png)]));
  console.log(`  ${'icon.ico'.padEnd(24)} Win  the shortcut "Play The Long Table.bat" makes`);
}

await browser.close();
console.log('\nRedrawn. `npm test` checks they are the sizes the manifest promises.');
