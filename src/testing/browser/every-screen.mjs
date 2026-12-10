/**
 * Every screen, drawn for real, with any error treated as a failure.
 *
 * Run it with:  npm run build && npm run screens
 *
 * This exists because two crashes reached a phone in two days — one on the
 * verdict card, one on the game-over screen — and both were a missing
 * import. Reading the code is how they were eventually found, and reading is
 * not reliable: the check in ../checks had to be taught five separate
 * lessons about what is code and what only looks like it, and each lesson
 * came from something it had already let through.
 *
 * So this does not read anything. It plays the game — deals, reveals every
 * card, calls the word, votes somebody out, reaches the end — and visits
 * every other screen there is, and fails if the browser throws once. A
 * missing import cannot hide from a screen that actually gets drawn.
 *
 * It is not part of `npm test` because it needs a browser, and the game
 * itself needs nothing but React. Run it before releasing.
 */
import { loadPlaywright } from './playwright.mjs';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { translate } from '../../i18n/translate.js';
import { loadAllStrings } from '../../i18n/strings/index.js';

// Thai and German load on demand in the app; the checks below read them directly.
await loadAllStrings();
import { SOUND_KEY } from '../../ui/sound/store.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..', '..', '..');

const dist = path.join(root, 'dist', 'index.html');
if (!existsSync(dist)) {
  console.error('Build it first:  npm run build');
  process.exit(2); // 2 = cannot run, which npm run verify reads as a skip
}

// A stale build is worse than no build: it reports bugs that were fixed an
// hour ago, or misses ones written since. This caught its own author out.
const newest = (dir) =>
  readdirSync(dir, { withFileTypes: true }).reduce((latest, entry) => {
    const full = path.join(dir, entry.name);
    if (entry.name === 'browser') return latest;
    const when = entry.isDirectory() ? newest(full) : statSync(full).mtimeMs;
    return Math.max(latest, when);
  }, 0);

if (newest(path.join(root, 'src')) > statSync(dist).mtimeMs) {
  console.error('The build is older than the code it came from. Run:  npm run build');
  process.exit(2); // 2 = cannot run, which npm run verify reads as a skip
}

let chromium;
let webkit;
const playwright = await loadPlaywright();
if (playwright) ({ chromium, webkit } = playwright);
else {
  console.error(
    'This one needs a real browser, which is not part of the game:\n' +
      '  npm install --no-save playwright && npx playwright install chromium\n' +
      'then run it again. `npm test` does not need any of this.',
  );
  process.exit(2); // 2 = cannot run, which npm run verify reads as a skip
}

const { snapshot } = await import('./layout.mjs');
const { createServer } = await import(path.join(root, 'server', 'server.js'));

const server = createServer();
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({
  // Whatever chromium is to hand: the one Playwright installed, or one
  // pointed at by PLAYWRIGHT_CHROMIUM.
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined,
  args: ['--no-sandbox'],
});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Pick somebody in a vote or a "who" list, then press the confirm that names them. */
async function choose(page, name) {
  await page.locator('.vote-grid button, .ts-seat button.ts-seat-body', { hasText: name }).first().click();
  await page.locator('.confirm-bar .btn.primary').click();
}
let bad = 0;
const UPDATE = process.argv.includes('--update');
const browserStamp = `chromium ${browser.version()}`;
const moved = [];
/** A picture for a person, and a measurement for the diff. See ./layout.mjs. */
const look = async (page, name) => {
  const note = await snapshot(page, name, { update: UPDATE, browser: browserStamp });
  if (note) moved.push(note);
};
const fail = (m) => { console.log('FAIL:', m); bad++; process.exitCode = 1; };

async function openPage(lang = 'en', hash = '') {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript((l) => {
    localStorage.setItem('imposter.seenRules', '1');
    localStorage.setItem('imposter.lang', l);
  }, lang);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && /is not defined|is not a function/.test(m.text()) && errors.push(m.text()));
  await page.goto(BASE + hash);
  await wait(700);
  return { ctx, page, errors };
}

/** Deal a game and look at every card, remembering who got what. */
async function dealAndReveal(page, seats) {
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card .btn.primary').first().click();
  await wait(300);
  for (const n of ['Ann', 'Ben', 'Cal', 'Dee', 'Eli', 'Fay'].slice(0, seats)) {
    await page.locator('input:not([type=radio])').first().fill(n);
    await page.keyboard.press('Enter');
  }
  await page.getByRole('button', { name: /Deal the cards|แจกไพ่|Karten austeilen/ }).click();
  await wait(400);
  // Whose card is next shows above the pass card, the next emblem marked (#110).
  if ((await page.locator('.deal-strip .deal-seat').count()) !== seats || (await page.locator('.deal-strip .deal-seat.now').count()) !== 1)
    fail('the pass screen does not show whose card is next');
  let word = null;
  const imposters = [];
  const roster = ['Ann', 'Ben', 'Cal', 'Dee', 'Eli', 'Fay'].slice(0, seats);
  for (let i = 0; i < seats; i++) {
    // Who is holding the phone now — the reveal order is shuffled, so the
    // position in this loop says nothing about the position in a vote grid.
    // The name on the pass card itself: the strip above it names everybody (#110).
    const onScreen = await page.locator('.reveal.shield').innerText();
    const whose = roster.find((n) => new RegExp(`\\b${n}\\b`).test(onScreen));
    await page.locator('.reveal.shield').click();
    const b = await page.locator('.reveal.shield').boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    await wait(650);
    const card = page.locator('.reveal.crew, .reveal.imposter, .reveal.neutral');
    await card.waitFor();
    const isImposter = (await page.locator('.reveal.imposter').count()) > 0;
    const text = (await card.locator('.big-word').textContent().catch(() => '')).trim();
    if (isImposter) imposters.push(whose);
    else if (!word && text) word = text;
    await page.mouse.up();
    await wait(120);
    await page.getByRole('button', { name: /Got it|Covered|start the round|เข้าใจแล้ว|ปิดแล้ว|เริ่มรอบ|Verstanden|Verdeckt|Runde/i }).first().click();
    await wait(120);
  }
  return { word, imposters };
}

const seen = [];

/* --- a first visit: no dialog on the hub, Imposter's rules once (#53) ----- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE);
  await wait(700);
  const onHub = await page.locator('[role=dialog]').count();
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card .btn.primary').first().click();
  await wait(400);
  const inGame = await page.locator('[role=dialog]').count();
  if (inGame) await page.locator('[role=dialog] .btn.primary').click();
  await wait(300);
  await page.reload();
  await wait(700);
  const again = await page.locator('[role=dialog]').count();
  if (onHub) fail('a first visit opens a dialog over the hub');
  else if (!inGame) fail("opening Imposter for the first time did not show its rules");
  else if (again) fail("Imposter's rules showed a second time");
  else if (errors.length) fail(`first visit: ${errors[0]}`);
  else seen.push("a first visit: nothing over the hub, Imposter's rules once");
  await ctx.close();
}

/* --- a private card is covered again when the phone is backgrounded ------ */
{
  const { ctx, page, errors } = await openPage('en');
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card .btn.primary').first().click();
  await wait(300);
  for (const name of ['Ann', 'Ben', 'Cal', 'Dee']) {
    await page.locator('input:not([type=radio])').first().fill(name);
    await page.keyboard.press('Enter');
  }
  await page.getByRole('button', { name: /Deal the cards|แจกไพ่|Karten austeilen/ }).click();
  await wait(400);
  await page.locator('.reveal.shield').click();
  const gate = page.locator('.reveal.shield');
  const box = await gate.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await wait(650);
  await page.locator('.reveal.crew, .reveal.imposter, .reveal.neutral').waitFor();
  await page.mouse.up();
  await wait(60);
  // Letting go covers the card at once: nothing of it is left on screen.
  if (await page.locator('.reveal:not(.shield)').count())
    fail('releasing the hold left the private card visible');
  // Look again, and background the phone while the card is still held.
  await page.mouse.down();
  await wait(650);
  await page.locator('.reveal:not(.shield)').waitFor();
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
  });
  await gate.waitFor();
  // Checked with the finger still down: backgrounding alone must cover it.
  const stillShowing = await page.locator('.reveal:not(.shield)').count();
  await page.mouse.up();
  if (stillShowing) fail('backgrounding pass-and-play left the private card visible');
  else if (errors.length) fail(`backgrounding pass-and-play: ${errors[0]}`);
  else seen.push('backgrounding covers the private card');
  await ctx.close();
}

/* --- the top bar's display and language sheets open on screen (#81, #84) - */
{
  const { ctx, page, errors } = await openPage('en');
  const inView = async () =>
    page.evaluate(() => {
      const menu = document.querySelector('.bottom-sheet[role="dialog"]');
      if (!menu) return 'no menu';
      const r = menu.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth ? 'ok' : `off screen at ${Math.round(r.top)},${Math.round(r.left)}`;
    });
  for (const [name, button] of [['settings', '.settings-button']]) {
    await page.locator(button).click();
    await wait(300);
    const where = await inView();
    if (where !== 'ok') fail(`the ${name} menu: ${where}`);
    await page.keyboard.press('Escape');
    await wait(200);
  }
  // Choosing a wood in the display sheet repaints the page at once (#84).
  await page.locator('.settings-button').click();
  await wait(300);
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.locator('.wood-card[aria-pressed="false"]').first().click();
  await wait(200);
  if ((await page.evaluate(() => document.documentElement.dataset.theme)) === before) fail('choosing a wood did not change the theme');
  // Choosing a language in the same sheet switches at once and keeps it open (#129).
  await page.locator('.bottom-sheet button.setting-row', { hasText: 'Deutsch' }).click();
  await wait(400);
  if ((await page.evaluate(() => document.documentElement.lang)) !== 'de') fail('choosing Deutsch did not switch the language');
  else if (!(await page.locator('.bottom-sheet').count())) fail('choosing a language closed the settings sheet');
  await page.locator('.bottom-sheet button.setting-row', { hasText: 'English' }).click();
  await wait(300);
  await page.keyboard.press('Escape');
  await wait(200);
  // And the same menus from a game's own top bar.
  await page.locator('.hub-mode').first().click();
  await wait(400);
  for (const [name, button] of [['settings', '.settings-button']]) {
    await page.locator(button).click();
    await wait(300);
    const where = await inView();
    if (where !== 'ok') fail(`the ${name} menu in a game: ${where}`);
    await page.keyboard.press('Escape');
    await wait(200);
  }
  if (errors.length) fail(`top-bar menus: ${errors[0]}`);
  else seen.push('the display and language menus open on screen');
  await ctx.close();
}

/* --- the lobby settings: a row opens its sheet, and says what was chosen -- */
for (const lang of ['en', 'th', 'de']) {
  const { ctx, page, errors } = await openPage(lang);
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card .btn.primary').first().click();
  await wait(300);
  for (const name of ['Ann', 'Ben', 'Cal', 'Dee']) {
    await page.locator('input:not([type=radio])').first().fill(name);
    await page.keyboard.press('Enter');
  }
  const rounds = page.locator('button.setting-row').nth(5);
  const before = await rounds.innerText();
  await rounds.click();
  await wait(400);
  const sheet = page.locator('.bottom-sheet');
  if (!(await sheet.count())) fail(`${lang}: the rounds row opened no sheet`);
  else {
    await look(page, `${lang} settings sheet`);
    await sheet.getByRole('button', { name: '2', exact: true }).click();
    await page.keyboard.press('Escape');
    // It slides away over --motion-exit (#108), in the built app too, where
    // the minifier writes the token as seconds.
    await wait(60);
    if (!(await page.locator('.bottom-sheet.leaving').count())) fail(`${lang}: the sheet vanished instead of leaving`);
    await wait(300);
    if (await sheet.count()) fail(`${lang}: Escape left the sheet open`);
    else if ((await rounds.innerText()) === before) fail(`${lang}: the rounds row did not follow the sheet`);
    // Standard with two rounds is exactly Quick, so that card is now chosen (#83).
    else if ((await page.locator('.preset-card[aria-pressed="true"]').count()) !== 1 || (await page.locator('.preset-card.yours.active').count()))
      fail(`${lang}: two rounds did not show as the Quick preset`);
  }
  // Every ⓘ opens its explanation in place, whole, inside its card or sheet
  // and on screen (#82): on the rows, then in each row's sheet.
  const tipFits = () =>
    page.evaluate(() => {
      const tip = document.querySelector('.tip');
      if (!tip) return 'nothing opened';
      tip.scrollIntoView({ block: 'nearest' });
      const box = tip.closest('.setting-list, .bottom-sheet') ?? document.body;
      const [t, b] = [tip.getBoundingClientRect(), box.getBoundingClientRect()];
      const inside = t.left >= b.left && t.right <= b.right && t.top >= b.top && t.bottom <= b.bottom;
      const onScreen = t.left >= 0 && t.right <= innerWidth && t.height <= innerHeight;
      return inside && onScreen ? 'ok' : `cut off (${Math.round(t.top)}–${Math.round(t.bottom)} in ${Math.round(b.top)}–${Math.round(b.bottom)})`;
    });
  const checkTips = async (where, scope) => {
    const dots = page.locator(`${scope} .info-dot`);
    for (let i = 0; i < (await dots.count()); i++) {
      await dots.nth(i).click();
      await wait(150);
      const fits = await tipFits();
      if (fits !== 'ok') fail(`${lang}: tip ${i + 1} ${where}: ${fits}`);
      await dots.nth(i).click();
      await wait(100);
    }
  };
  await checkTips('on the rows', '.settings');
  const sheetRows = page.locator('button.setting-row');
  for (let i = 0; i < (await sheetRows.count()); i++) {
    // Wait on the sheet itself, not a fixed time: on a busy machine a sheet
    // still leaving re-renders the rows, and the next click lands on one
    // that is being replaced.
    await sheetRows.nth(i).click();
    await page.locator('.bottom-sheet:not(.leaving)').waitFor();
    await checkTips(`in sheet ${i + 1}`, '.bottom-sheet');
    await page.keyboard.press('Escape');
    await page.locator('.bottom-sheet').waitFor({ state: 'detached' });
  }
  if (errors.length) fail(`${lang} settings: ${errors[0]}`);
  else {
    seen.push(`${lang}: settings rows open their sheets and follow them; every tip reads whole`);
    await look(page, `${lang} settings rows`);
  }
  await ctx.close();
}

/* --- holding with a mouse turns the card, near its edge too (#117) ------ */
for (const [engineName, engine] of [['chromium', chromium], ['webkit', webkit]]) {
  let other;
  try {
    other = await engine.launch();
  } catch {
    seen.push(`holding with a mouse in ${engineName}: skipped, browser not installed`);
    continue;
  }
  const ctx = await other.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => {
    localStorage.setItem('imposter.seenRules', '1');
    localStorage.setItem('imposter.lang', 'en');
  });
  const page = await ctx.newPage();
  await page.goto(BASE);
  await wait(600);
  for (const n of ['Ann', 'Ben', 'Cal', 'Dee']) {
    await page.locator('input:not([type=radio])').first().fill(n);
    await page.keyboard.press('Enter');
  }
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card .btn.primary').first().click();
  await wait(300);
  await page.getByRole('button', { name: 'Deal the cards' }).click();
  await wait(300);
  await page.locator('.reveal.shield').click();
  await wait(200);
  const box = await page.locator('.reveal.shield').boundingBox();
  // Near the left edge, then off the card while still held: the turn pulls
  // the edge away from a still cursor, which used to cover the card at once.
  await page.mouse.move(box.x + box.width * 0.06, box.y + box.height / 2);
  await page.mouse.down();
  await wait(300);
  await page.mouse.move(box.x - 30, box.y + box.height / 2, { steps: 4 });
  await wait(700);
  const shown = await page.locator('.reveal:not(.shield)').count();
  await page.mouse.up();
  await wait(120);
  const coveredAfter = !(await page.locator('.reveal:not(.shield)').count());
  if (!shown) fail(`holding with a mouse in ${engineName}: the ring filled but the card did not turn`);
  else if (!coveredAfter) fail(`holding with a mouse in ${engineName}: letting go left the card visible`);
  else seen.push(`holding with a mouse turns the card in ${engineName}, and letting go covers it`);
  await other.close();
}

/* --- switching a setting on or off moves no text (#124) ------------------ */
for (const [engineName, engine] of [['chromium', chromium], ['webkit', webkit]]) {
  let other;
  try {
    other = await engine.launch();
  } catch {
    seen.push(`switches stay still in ${engineName}: skipped, browser not installed`);
    continue;
  }
  const page = await (await other.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await page.addInitScript(() => {
    localStorage.setItem('imposter.seenRules', '1');
    localStorage.setItem('imposter.lang', 'en');
  });
  await page.goto(BASE);
  await wait(600);
  for (const n of ['Ann', 'Ben', 'Cal', 'Dee']) {
    await page.locator('input:not([type=radio])').first().fill(n);
    await page.keyboard.press('Enter');
  }
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card .btn.primary').first().click();
  await wait(300);
  const titles = () =>
    page.evaluate(() => [...document.querySelectorAll('.setting-row-title')].map((t) => Math.round(t.getBoundingClientRect().top)));
  const switches = page.locator('.setting-row .switch');
  let moved = null;
  for (let i = 0; i < (await switches.count()) && !moved; i++) {
    await switches.nth(i).scrollIntoViewIfNeeded();
    const before = await titles();
    await switches.nth(i).click();
    await wait(250);
    const after = await titles();
    const shift = before.findIndex((y, k) => Math.abs(y - after[k]) > 1);
    if (shift >= 0) moved = `switch ${i + 1} moved row ${shift + 1} by ${after[shift] - before[shift]}px`;
    await switches.nth(i).click();
    await wait(250);
  }
  if (moved) fail(`switches in ${engineName}: ${moved}`);
  else seen.push(`switching settings on and off moves no text in ${engineName}`);
  await other.close();
}

/* --- sound: off until switched on, then the round's moments play (#118) -- */
{
  const { ctx, page, errors } = await openPage('en');
  await page.evaluate(() => {
    window.__sounds = [];
    window.addEventListener('sound', (e) => window.__sounds.push(e.detail));
  });
  await page.locator('.settings-button').click();
  await wait(300);
  const sw = page.locator('.bottom-sheet .switch');
  const offAtFirst = (await sw.getAttribute('aria-checked')) === 'false';
  await sw.click();
  await wait(150);
  const stored = await page.evaluate(() => localStorage.getItem('imposter.sound'));
  await page.keyboard.press('Escape');
  await wait(300);
  await dealAndReveal(page, 3);
  const heard = await page.evaluate(() => window.__sounds.filter((s) => s.played).map((s) => s.name));
  if (!offAtFirst) fail('sound was on before anybody switched it on');
  else if (stored !== 'on') fail('switching sound on was not remembered');
  else if (!heard.includes('deal') || !heard.includes('flip')) fail(`the round played ${heard.join(', ') || 'nothing'}, not the deal and the card turning`);
  else if (errors.length) fail(`sound: ${errors[0]}`);
  else seen.push(`sound is off until switched on, then plays: ${[...new Set(heard)].join(', ')}`);
  await ctx.close();
}

/* --- 1. an imposter calls the word: the road to the game-over screen ---- */
{
  const { ctx, page, errors } = await openPage('th');
  const { word, imposters } = await dealAndReveal(page, 4);
  // whoever is up taps the call button when it is their turn
  const callButton = page.getByRole('button', { name: /ฉันรู้คำแล้ว|I know the word/ });
  if (!(await callButton.count())) fail('no way to call the word');
  await callButton.click();
  await wait(400);
  // pick the imposter as the caller, take the phone, then name the word
  await choose(page, imposters[0]);
  await wait(350);
  const gate = page.getByRole('button', { name: /ถือไว้แล้วค่อยแตะ|tap when holding|Tippe/i }).first();
  if (await gate.count()) { await gate.click(); await wait(350); }
  if (!(await page.locator('input').count())) {
    console.log('  (call screen shows:', (await page.locator('.shell').innerText()).replace(/\n+/g, ' | ').slice(0, 200), ')');
    const buttons = await page.locator('button').allTextContents();
    console.log('  (buttons:', buttons.map((b) => b.trim()).filter(Boolean).join(' | '), ')');
  }
  await page.locator('input:not([type=radio])').first().fill(word);
  await page.getByRole('button', { name: /ทายเลย|Call it/ }).last().click();
  await wait(800);
  // the verdict of a call, then the game-over screen
  for (let i = 0; i < 3; i++) {
    const next = page.getByRole('button', { name: /ต่อไป|Continue|Got it|เล่นอีก|Play again/i }).first();
    if (await next.count()) { await next.click(); await wait(500); }
  }
  await page.locator('.shell').innerText();
  const trophy = await page.locator('svg').count();
  if (errors.length) fail(`calling the word: ${errors[0]}`);
  else { seen.push(`game over after a call (${trophy} icons drawn)`); await look(page, 'game over after a call'); }
  await ctx.close();
}

/* --- 2. vote the imposter out, every ending the votes can reach --------- */
for (const lang of ['en', 'th', 'de']) {
  const { ctx, page, errors } = await openPage(lang);
  const { imposters } = await dealAndReveal(page, 4);
  // The round's main action starts on screen, not below the fold (#105).
  const reach = await page.evaluate(() => {
    const b = document.querySelector('.action-bar .btn.primary')?.getBoundingClientRect();
    return b ? Math.round(b.bottom) - innerHeight : 'no action bar';
  });
  if (reach === 'no action bar' || reach > 0) fail(`${lang}: the clues' main button is ${reach === 'no action bar' ? 'missing its bar' : `${reach}px below the screen`}`);
  // The speaking ring glides to the next speaker and lands on their emblem (#110).
  await page.locator('.action-bar .btn.primary').click();
  await wait(600);
  const onSpeaker = await page.evaluate(() => {
    const r = document.querySelector('.ts-ring')?.getBoundingClientRect();
    const a = document.querySelector('.ts-seat.speaking .avatar')?.getBoundingClientRect();
    return r && a ? Math.abs(r.left - a.left) + Math.abs(r.top - a.top) : 'missing';
  });
  if (onSpeaker === 'missing' || onSpeaker > 2) fail(`${lang}: the speaking ring is ${onSpeaker === 'missing' ? 'missing' : `${Math.round(onSpeaker)}px off the speaker`}`);
  await page.getByRole('button', { name: /Everyone has spoken|พูดครบ|abgestimmt|abstimmen|โหวต/i }).first().click();
  await wait(300);
  // A new phase opens at its top, with focus on its heading (#104).
  const start = await page.evaluate(() => ({ y: Math.round(scrollY), focus: document.activeElement?.tagName }));
  if (start.y !== 0 || !/^H[12]$/.test(start.focus)) fail(`${lang}: the vote opened at ${start.y}px with focus on ${start.focus}`);
  // One tap only picks: the table is still voting until the confirm is pressed.
  await page.locator('.ts-seat button.ts-seat-body', { hasText: imposters[0] }).first().click();
  await wait(300);
  if (!(await page.locator('.confirm-bar').count()) || (await page.locator('.reveal.crew, .reveal.imposter, .verdict').count()))
    fail(`${lang}: one tap on a seat decided the vote`);
  await page.locator('.confirm-bar .btn.primary').click();
  // The verdict's beat (#109): the chosen seat first, then a tap skips to
  // the answer.
  await wait(120);
  if (!(await page.locator('.verdict-beat').count())) fail(`${lang}: no beat before the verdict`);
  else {
    await page.locator('.verdict-beat').click();
    await wait(150);
    if (!(await page.locator('.stamp').count())) fail(`${lang}: tapping the beat did not show the verdict`);
  }
  await wait(450);
  // verdict → steal or game over → play again
  for (let i = 0; i < 4; i++) {
    const guess = page.locator('input:not([type=radio])').first();
    if (await guess.count() && (await page.locator('.shell').innerText()).match(/guess|ทาย|raten/i)) {
      await guess.fill('not the word');
    }
    const next = page.getByRole('button', { name: /Continue|Got it|Play again|ต่อไป|เล่นอีก|Weiter|Nochmal|Guess|ทาย|Raten/i }).first();
    if (!(await next.count())) break;
    await next.click();
    await wait(450);
  }
  if (errors.length) fail(`${lang} voting it out: ${errors[0]}`);
  else { seen.push(`${lang}: vote → verdict → end`); await look(page, `${lang} game over`); }
  await ctx.close();
}

/* --- 3. every other screen there is ------------------------------------ */
for (const [name, hash] of [['icons', '#icons'], ['crash', '#crash']]) {
  const { ctx, page, errors } = await openPage('en', hash);
  await wait(600);
  const drawn = await page.locator('svg, .board-cell, .card').count();
  if (errors.length) fail(`${name}: ${errors[0]}`);
  else { seen.push(`${name} (${drawn} things drawn)`); await look(page, name); }
  await ctx.close();
}

{
  const { ctx, page, errors } = await openPage('de');
  // Each way to play opens the game library, with Imposter in it (#51).
  for (const nth of [0, 1]) {
    await page.locator('.hub-mode').nth(nth).click();
    await wait(400);
    if (!(await page.locator('.game-card').count())) fail(`mode ${nth} did not open the game library`);
    // A game's rules close back onto the library that opened them, both by
    // "Got it" and by the browser's back button, not onto the hub.
    for (const leave of ['got it', 'browser back']) {
      await page.locator('.game-card .btn:not(.primary)').first().click();
      await wait(400);
      if (leave === 'got it') await page.getByRole('button', { name: /Verstanden/ }).click();
      else await page.goBack();
      await wait(400);
      if (!(await page.locator('.game-card').count())) fail(`mode ${nth}: leaving the rules by ${leave} did not return to the game library`);
    }
    await page.getByRole('button', { name: /Zurück/ }).first().click();
    await wait(400);
  }
  for (const [scope, label] of [
    [page.locator('footer'), /So funktioniert/],
    [page.getByRole('navigation'), /Wortpakete/],
    [page.locator('footer'), /Was ist neu/],
  ]) {
    await scope.getByRole('button', { name: label }).click();
    await wait(500);
    // The pack library: a pack's row opens a sheet of its words.
    if (String(label).includes('Wortpakete')) {
      await page.locator('.pack-shelf button.setting-row').first().click();
      await wait(400);
      if (!(await page.locator('.bottom-sheet .word-list li').count())) fail('a pack row opened no sheet of words');
      await page.keyboard.press('Escape');
      await wait(300);
      if (await page.locator('.bottom-sheet').count()) fail('Escape left the pack sheet open');
    }
    await page.getByRole('button', { name: /Zurück|Alles klar/ }).first().click();
    await wait(400);
  }
  if (errors.length) fail(`the home-screen links: ${errors[0]}`);
  else { seen.push('game library from both modes, rules, pack library and what is new'); await look(page, 'home links'); }
  await ctx.close();
}

/* --- 4. the Random Wheel: empty, filled, a spin to its result, removed, put back (#205) */
// Reached as a player reaches it: hub -> Play on one phone -> Play Random Wheel.
// Each run is one browser, language, mode and motion setting. The spin is a
// seeded pick (the page's random source is fixed), so a picture and a layout
// are the same every run; the wait is on the result appearing, never a sleep.
// The runs that keep motion on wait for the real turn (3 to 4.5 seconds, #215); the rest use
// reduced motion, where the result is there at once. Chromium's runs keep a
// layout baseline; WebKit's keep a picture for a person to open, because its
// fonts differ from the machine that wrote the baseline.
const WHEEL_LONG_THAI = 'ข้าวผัดกะเพราไก่ไข่ดาวไม่เผ็ดมากพิเศษ'; // 37 characters, under the 40 cut
const WHEEL_ENTRIES = ['Pad Thai', 'Pizza', WHEEL_LONG_THAI, 'Ramen', 'Tacos'];
const WHEEL_RUNS = [
  { engine: 'chromium', lang: 'en', mode: 'light', motion: true, party: false },
  { engine: 'chromium', lang: 'en', mode: 'dark', motion: false, party: true },
  { engine: 'chromium', lang: 'th', mode: 'light', motion: false, party: false },
  { engine: 'chromium', lang: 'de', mode: 'dark', motion: false, party: false },
  { engine: 'webkit', lang: 'en', mode: 'light', motion: true, party: false },
  { engine: 'webkit', lang: 'th', mode: 'dark', motion: false, party: true },
];
const engines = { chromium, webkit };
const SHOTS = path.join(here, 'shots');

for (const run of WHEEL_RUNS) {
  const label = `${run.engine} ${run.lang} ${run.mode}${run.motion ? '' : ' reduced'}`;
  let other = browser;
  if (run.engine !== 'chromium') {
    try {
      other = await engines[run.engine].launch();
    } catch {
      seen.push(`the Random Wheel in ${run.engine}: skipped, browser not installed`);
      continue;
    }
  }
  const stamp = `${run.engine} ${other.version()}`;
  const ctx = await other.newContext({
    viewport: { width: 390, height: 844 },
    colorScheme: run.mode,
    reducedMotion: run.motion ? 'no-preference' : 'reduce',
  });
  await ctx.addInitScript(
    ([lang, mode, soundKey]) => {
      localStorage.setItem('imposter.seenRules', '1');
      localStorage.setItem('wheel.seenRules', '1');
      localStorage.setItem('imposter.lang', lang);
      localStorage.setItem('imposter.mode', mode);
      localStorage.setItem(soundKey, 'on');
      // A fixed seed for the wheel's one random read: the same pick every run.
      const real = crypto.getRandomValues.bind(crypto);
      crypto.getRandomValues = (a) => (a instanceof Uint32Array && a.length === 1 ? ((a[0] = 0x2545f491), a) : real(a));
    },
    [run.lang, run.mode, SOUND_KEY],
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const motionSetting = run.motion ? 'no-preference' : 'reduce';
  // A picture, and for Chromium a layout baseline. The layout measurement
  // turns motion off and back on, so say again what this run asked for.
  const shot = async (state) => {
    const name = `wheel ${label} ${state}`;
    if (run.engine === 'chromium') {
      const note = await snapshot(page, name, { update: UPDATE, browser: stamp });
      if (note) moved.push(note);
      await page.emulateMedia({ reducedMotion: motionSetting });
    } else {
      mkdirSync(SHOTS, { recursive: true });
      await page.screenshot({ path: path.join(SHOTS, `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`) });
    }
  };
  const problems = [];
  const check = (ok, what) => ok || problems.push(what);
  const spun = () =>
    page.waitForFunction(
      () => document.querySelector('.wheel-result .wheel-pick') && !document.querySelector('.action-bar .btn.primary').disabled,
      null,
      { timeout: 9000 },
    );
  const pickText = async () => (await page.locator('.wheel-pick').innerText()).trim();
  const values = () => page.locator('.wheel-row input').evaluateAll((els) => els.map((e) => e.value));
  const feedback = () => page.evaluate(() => window.__wheelFeedback.splice(0));

  try {
    await page.goto(BASE);
    await page.waitForSelector('.hub-mode');
    if (run.party) {
      for (const n of ['Ann', 'Ben', 'Cal']) {
        await page.locator('input:not([type=radio])').first().fill(n);
        await page.keyboard.press('Enter');
      }
    }
    await page.locator('.hub-mode').first().click();
    await page.locator('.game-card').nth(1).locator('.btn.primary').click();
    await page.waitForSelector('.ls');
    check((await page.evaluate(() => document.documentElement.dataset.mode)) === run.mode, `the page is not in ${run.mode} mode`);
    check((await page.locator('.ls').count()) === 1, 'the turntable is not drawn');

    // Empty: Spin is off and the reason is text on the screen.
    check(await page.locator('.action-bar .btn.primary').isDisabled(), 'Spin is on with an empty list');
    check(((await page.locator('.wheel-problem').textContent().catch(() => '')) ?? '').trim().length > 0, 'an empty list gives no reason for Spin being off');
    check((await page.locator('.wheel-pick').count()) === 0, 'a result shows before any spin');
    await shot('empty');

    // Use the party puts the seated people on the wheel; otherwise it is off.
    if (run.party) {
      await page.locator('.wheel-head .btn').click();
      const named = (await values()).join();
      check(named === 'Ann,Ben,Cal', `Use the party filled ${named || 'nothing'}`);
    } else {
      check(await page.locator('.wheel-head .btn').isDisabled(), 'Use the party is on with nobody seated');
    }

    // Filled, with a long Thai entry; Enter in a filled row opens the next.
    // (After Use the party, three rows are already there: type over them.)
    const typed = run.party ? 3 : 1;
    for (let i = 0; i < typed; i++) await page.locator('.wheel-row input').nth(i).fill(WHEEL_ENTRIES[i]);
    for (let i = typed; i < WHEEL_ENTRIES.length; i++) {
      await page.keyboard.press('Enter');
      await page.keyboard.type(WHEEL_ENTRIES[i]);
    }
    check((await values()).filter(Boolean).length === WHEEL_ENTRIES.length, 'the entries were not all typed');
    check(!(await page.locator('.action-bar .btn.primary').isDisabled()), 'Spin is off with a full list');
    check((await page.locator('.wheel-problem').count()) === 0, 'a reason shows with a good list');
    await shot('filled');

    await page.evaluate(() => {
      window.__wheelFeedback = [];
      window.addEventListener('sound', ({ detail }) => {
        if (detail.played) window.__wheelFeedback.push(detail.name);
      });
      Object.defineProperty(navigator, 'vibrate', {
        configurable: true,
        value: (ms) => { window.__wheelFeedback.push(ms); return true; },
      });
    });
    // Spin: the result lands on the announced plate.
    await page.locator('.action-bar .btn.primary').click();
    if (run.motion) {
      check(await page.locator('.action-bar .btn.primary').isDisabled(), 'Spin stayed on while the wheel turned');
      check((await page.locator('.wheel-pick').count()) === 0, 'the result showed before the wheel stopped');
    }
    await spun();
    const effects = await feedback();
    const clacks = effects.slice(0, -2);
    check(
      effects.at(-2) === 'land' && effects.at(-1) === 18 &&
        (run.motion ? clacks.length >= 10 && clacks.every((name) => name === 'clack') : clacks.length === 0),
      `expected ${run.motion ? 'many clacks, then ' : ''}one landing sound and buzz; got ${effects.join(', ') || 'nothing'}`,
    );
    const first = await pickText();
    const live = page.locator('.wheel-result[aria-live="polite"]');
    check((await live.locator('.wheel-pick').count()) === 1, 'the result is not in the aria-live region');
    check((await live.innerText()).includes(first), 'the aria-live region does not carry the result');
    check(WHEEL_ENTRIES.includes(first), `the wheel picked "${first}", which was never on it`);
    check((await page.locator('.ls-plate.picked').count()) === 1, 'no slice is marked as picked');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'the wheel screen scrolls sideways');
    await shot('result');

    // Remove and spin again with sound off: the pick leaves the list and the rest turn.
    await page.locator('.settings-button').click();
    const sheet = page.locator('.bottom-sheet');
    await sheet.locator('.switch[aria-checked="true"]').click();
    await page.keyboard.press('Escape');
    await sheet.waitFor({ state: 'hidden' });
    await page.locator('.wheel-after .btn').first().click();
    await spun();
    check((await feedback()).join(',') === '18', 'a muted spin should only buzz once, on landing');
    const second = await pickText();
    const left = await values();
    check(left.length === WHEEL_ENTRIES.length - 1, `Remove and spin again left ${left.length} entries`);
    check(!left.includes(first), 'the removed pick is still on the list');
    check(left.includes(second), `the second pick "${second}" is not on the list`);
    check((await page.locator('.wheel-after .btn.ghost').count()) === 1, 'Put everything back is not offered after a removal');
    await shot('removed');

    // Put everything back: the list from before the first removal, no result.
    await page.locator('.wheel-after .btn.ghost').click();
    await page.waitForFunction(() => !document.querySelector('.wheel-pick'));
    const back = (await values()).join('|');
    check(back === WHEEL_ENTRIES.join('|'), `Put everything back gave ${back}`);
    check((await page.locator('.wheel-after').count()) === 0, 'the result plate stayed after putting everything back');
    await shot('put back');

    // Use real mouse events around the stationary clip, which holds capture while the disc turns.
    const clip = page.locator('.ls-clip');
    const disc = page.locator('.ls-disc');
    check(await disc.evaluate((el) => getComputedStyle(el).touchAction) === 'pan-y', 'the disc blocks vertical scrolling');
    await clip.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await clip.boundingBox();
    const pointAt = (angle) => {
      const radians = angle * Math.PI / 180;
      return [x + width / 2 + width * 0.3 * Math.sin(radians), y + height / 2 - height * 0.3 * Math.cos(radians)];
    };
    const transform = () => disc.evaluate((el) => getComputedStyle(el).transform);
    const still = await transform();
    await page.mouse.click(...pointAt(0));
    check(await transform() === still, 'tapping the disc turned it');
    check((await page.locator('.wheel-pick').count()) === 0, 'tapping the disc picked an entry');

    await page.mouse.move(...pointAt(0));
    await page.mouse.down();
    for (let angle = 2; angle <= 16; angle += 2) {
      // One small step per frame keeps the drag below flick speed.
      await page.evaluate(() => new Promise(requestAnimationFrame));
      await page.mouse.move(...pointAt(angle));
    }
    const held = await transform();
    await page.mouse.up();
    check(run.motion ? held !== still : held === still, 'the held disc did not respect the motion setting');
    check(await transform() === held, 'the disc moved after a slow release');
    check((await page.locator('.wheel-pick').count()) === 0, 'a slow drag picked an entry');
    check(!(await page.locator('.action-bar .btn.primary').isDisabled()), 'a slow drag started a spin');

    const history = page.locator('.wheel-history');
    const historyNames = () => history.locator('li').allTextContents();
    const recent = [second, first];
    check(JSON.stringify(await historyNames()) === JSON.stringify(recent), 'the history lost or reordered a pick after removal and put-back');

    // Flick both clockwise and backwards across the two engines.
    const direction = run.engine === 'chromium' ? 1 : -1;
    await page.mouse.move(...pointAt(0));
    await page.mouse.down();
    for (const angle of [50, 100, 150]) await page.mouse.move(...pointAt(direction * angle));
    await page.mouse.up();
    if (run.motion) {
      check(await disc.evaluate((el) => el.classList.contains('spinning')), 'a fast flick did not start a spin');
      check((await page.locator('.wheel-pick').count()) === 0, 'the flick showed its result before landing');
      check(JSON.stringify(await historyNames()) === JSON.stringify(recent), 'the history changed before the result landed');
    }
    await spun();
    check(await pickText() === first, 'the flick and button gave different results with the same seed');
    if (!run.motion) check(await transform() === still, 'a flick moved the disc under reduced motion');

    // Picked so far counts repeated picks and only lasts for this visit (#220).
    const lastThree = [await pickText(), ...recent];
    check(JSON.stringify(await historyNames()) === JSON.stringify(lastThree), 'three spins did not leave three picks, newest first');
    check(await history.evaluate((el) => !el.closest('[aria-live]')), 'the history is inside a live region');
    await page.locator('.wheel-row input').first().fill('Noodles');
    check(JSON.stringify(await historyNames()) === JSON.stringify(lastThree), 'editing the entries changed the history');
    const clearHistory = history.getByRole('button');
    check((await clearHistory.boundingBox())?.height >= 52, 'Clear history has a touch target under 52px');
    await clearHistory.click();
    check((await history.count()) === 0, 'Clear did not hide the empty history');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (let i = 0; i < 9; i++) {
      await page.locator('.action-bar .btn.primary').click();
      await spun();
      check((await historyNames()).length === Math.min(i + 1, 8), 'the history did not keep up to eight picks after Clear');
    }
    await page.reload();
    await page.locator('.hub-mode').first().click();
    await page.locator('.game-card').nth(1).locator('.btn.primary').click();
    await page.waitForSelector('.ls');
    check((await history.count()) === 0, 'pick history survived a reload');

    // Party emblems follow exact names, and the result keeps its avatar on a full wheel.
    if (run.party) {
      const useParty = page.locator('.wheel-head .btn');
      const spinButton = page.locator('.action-bar .btn.primary');
      const faces = page.locator('.ls-face .emblem-icon');
      const avatar = page.locator('.wheel-pick > .avatar');
      const rows = page.locator('.wheel-row input');

      await useParty.click();
      check(await faces.count() === 3, 'Use the party did not put an emblem on each plate');
      await spinButton.click();
      await spun();
      check(await avatar.isVisible(), 'the seated pick has no avatar');
      const pickedFace = page.locator('.ls-plate.picked + g .ls-face path');
      if (await pickedFace.count() && await avatar.count()) {
        check(await pickedFace.getAttribute('d') === await avatar.locator('path').getAttribute('d'), 'the picked plate and result show different emblems');
      }

      const name = await pickText();
      await rows.nth((await values()).indexOf(name)).fill(name.toLowerCase());
      check(await faces.count() === 2, 'a typed name that differs in case got a party emblem');
      await spinButton.click();
      await spun();
      check(await pickText() === name.toLowerCase(), 'the seeded spin did not pick the typed name');
      check(await avatar.count() === 0, 'the typed pick got a party avatar');

      await page.setViewportSize({ width: 320, height: 844 });
      await page.goto(BASE);
      await page.waitForSelector('.hub-mode');
      for (const n of ['Dara', 'Elif', 'Frieda', 'Gabi', 'Hana', 'Maximilian', 'ศิริพร']) {
        const input = page.locator('input:not([type=radio])').first();
        await input.fill(n);
        await input.press('Enter');
      }
      await page.locator('.hub-mode').first().click();
      await page.locator('.game-card').nth(1).locator('.btn.primary').click();
      await useParty.click();

      const partyShot = async (count, emblems, variant = 'party') => {
        check(await page.locator('.ls-plate').count() === count, `expected ${count} plates at 320px`);
        check(await faces.count() === emblems, `expected ${emblems} plate emblems at ${count} slices`);
        check(await page.locator('.ls-name, .ls-face').evaluateAll(
          (els) => els.every((el) => el.getAttribute('transform').includes('rotate(-90)')),
        ), `the names and emblems do not all read outward at ${count} slices`);
        await spinButton.click();
        await spun();
        check(await avatar.isVisible(), `the seated pick has no avatar at ${count} slices`);
        check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `the ${count}-slice wheel scrolls sideways`);
        await page.evaluate(() => window.scrollTo(0, 0));
        mkdirSync(SHOTS, { recursive: true });
        await page.screenshot({ path: path.join(SHOTS, `wheel-${run.engine}-${run.lang}-320-${count}-${variant}.png`) });
      };
      await partyShot(10, 10);

      const removeLast = page.locator('.wheel-remove').last();
      await removeLast.click();
      await removeLast.click();
      await rows.nth(0).fill('Pizza');
      await rows.nth(2).fill('Ramen');
      await rows.nth(4).fill('Tacos');
      await partyShot(8, 5, 'mixed');
      await useParty.click();

      // Insert six typed guests, leaving a seated name at the seeded pick.
      for (const [i, guest] of ['Inez', 'Jules', 'Kai', 'Leonie', 'Mali', 'Nok'].entries()) {
        await rows.nth(i).press('Enter');
        await rows.nth(i + 1).fill(guest);
      }
      await partyShot(16, 0);
    }

    // Paste and undo list edits in both browser engines.
    const list = page.locator('section[aria-labelledby="wheel-list-title"]');
    const listButton = (key) => list.getByRole('button', { name: translate(run.lang, key), exact: true });
    const clear = listButton('wheel.clear');
    const add = listButton('wheel.add');
    const status = list.getByRole('status');
    const undo = status.getByRole('button', { name: translate(run.lang, 'wheel.undo'), exact: true });
    await clear.click();
    await add.click();
    check((await undo.count()) === 0, 'Undo stayed after editing the list');
    await list.locator('input').first().evaluate((input, text) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/plain', text);
      input.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
    }, WHEEL_ENTRIES.join('\n'));
    check((await values()).join('|') === WHEEL_ENTRIES.join('|'), 'pasting five lines did not give five rows');

    await list.locator('.wheel-remove').first().click();
    check((await values()).join('|') === WHEEL_ENTRIES.slice(1).join('|'), 'the row was not removed');
    check((await status.innerText()).includes(WHEEL_ENTRIES[0]), 'the removal notice did not name the removed entry');
    await undo.click();
    check((await values()).join('|') === WHEEL_ENTRIES.join('|'), 'Undo did not restore the removed row');

    await add.click();
    const withBlank = [...WHEEL_ENTRIES, ''].join('|');
    await clear.click();
    check((await values()).length === 0 && (await clear.count()) === 0, 'Clear the list left rows or stayed visible');
    await undo.click();
    check((await values()).join('|') === withBlank, 'Undo did not restore the cleared list with its blank row');

    if (run.party) {
      // Whoever is seated now: the emblem checks above may have seated more than Ann, Ben and Cal.
      const seated = await page.evaluate(() => JSON.parse(localStorage.getItem('imposter.roster') || '[]').join('|'));
      await listButton('wheel.useParty').click();
      check(seated.startsWith('Ann|Ben|Cal') && (await values()).join('|') === seated, 'Use the party did not replace the list');
      await undo.click();
      check((await values()).join('|') === withBlank, 'Undo did not restore the list before Use the party');
    }
  } catch (e) {
    problems.push(`the run stopped: ${e.message.split('\n')[0]}`);
  }
  if (errors.length) problems.push(`the page threw: ${errors[0]}`);
  if (problems.length) fail(`Random Wheel (${label}): ${problems.join('; ')}`);
  else seen.push(`Random Wheel in ${label}: spin, drag, flick, pick history, emblems, paste, remove, clear and undo`);
  await ctx.close();
  if (other !== browser) await other.close();
}

/* --- the wheel's rules show once, on its first visit, and its key is its own */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => localStorage.setItem('imposter.seenRules', '1'));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(BASE);
  await page.waitForSelector('.hub-mode');
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card').nth(1).locator('.btn.primary').click();
  await page.waitForSelector('.ls');
  const shown = await page.locator('[role=dialog]').count();
  if (shown) await page.locator('[role=dialog] .btn.primary').click();
  await page.reload();
  await page.waitForSelector('.hub-mode');
  await page.locator('.hub-mode').first().click();
  await page.locator('.game-card').nth(1).locator('.btn.primary').click();
  await page.waitForSelector('.ls');
  const again = await page.locator('[role=dialog]').count();
  const keys = await page.evaluate(() => [localStorage.getItem('imposter.seenRules'), localStorage.getItem('wheel.seenRules')]);
  if (!shown) fail("opening the wheel for the first time did not show its rules, though Imposter's were seen");
  else if (again) fail("the wheel's rules showed a second time");
  else if (keys[1] !== '1') fail("the wheel's rules were not remembered under its own key");
  else if (errors.length) fail(`the wheel's first visit: ${errors[0]}`);
  else seen.push("the wheel's rules show once on its first visit, under their own key");
  await ctx.close();
}

console.log(seen.map((s) => '  ✓ ' + s).join('\n'));
if (moved.length) {
  console.log(`\n${moved.length} screen(s) have moved since the baseline:\n`);
  for (const note of moved) console.log(note);
  process.exitCode = 1;
}
console.log(
  bad
    ? `${bad} screen(s) threw`
    : `every screen drew without throwing ✓${moved.length ? '' : ' · layout unchanged'}`,
);
await browser.close();
server.closeAllConnections?.();
server.close();
