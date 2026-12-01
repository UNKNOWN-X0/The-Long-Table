#!/usr/bin/env node
/**
 * Adds a shared pack, or a shared role (#153), to the community library.
 *
 *   npm run community -- add "<share code>" [--by "Name to credit"]
 *   npm run community -- add-role "<role code>" [--by "Name to credit"]
 *
 * The code is the one the pack editor makes ("Send this to anybody"), pasted
 * into a "Share a pack" issue. It writes
 * src/content/words/community/<lang>/<name>.json and refuses to overwrite a
 * pack that is already there. Review the words before committing: they go
 * out to everybody.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodePack, toText } from '../src/content/words/custom.js';
import { WORD_LANGUAGES } from '../src/content/words/index.js';
import { CREDIT_MAX, slugFor } from '../src/content/words/community-pack.js';

/**
 * Write a new file, refusing to replace one. The `wx` flag makes "is it
 * there?" and "write it" one step, so nothing can appear in between.
 */
function writeNew(file, data, hint) {
  try {
    writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, { flag: 'wx' });
  } catch (e) {
    if (e.code !== 'EEXIST') throw e;
    console.error(`${file} already exists. ${hint}`);
    process.exit(1);
  }
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content', 'words', 'community');
const [command, code, ...rest] = process.argv.slice(2);
const byAt = rest.indexOf('--by');
const by = byAt >= 0 ? String(rest[byAt + 1] ?? '').trim().slice(0, CREDIT_MAX) : '';

if (command === 'add-role' && code) {
  await addRole(code, by);
  process.exit(0);
}
if (command !== 'add' || !code) {
  console.error('usage: npm run community -- add "<share code>" [--by "Name to credit"]\n' +
    '       npm run community -- add-role "<role code>" [--by "Name to credit"]');
  process.exit(2);
}

const pack = decodePack(code);
if (!pack) {
  console.error('That code did not open. Copy the whole thing and try again.');
  process.exit(1);
}
if (!WORD_LANGUAGES.some((l) => l.id === pack.lang)) {
  console.error(`Unknown word language "${pack.lang}".`);
  process.exit(1);
}

const file = join(root, pack.lang, `${slugFor(pack.name)}.json`);

const data = { name: pack.name, emoji: pack.emoji, ...(by && { by }), words: toText(pack.pairs).split('\n') };
mkdirSync(dirname(file), { recursive: true });
writeNew(file, data, 'Rename the pack or edit that file.');
console.log(`added ${pack.emoji} ${pack.name} (${pack.pairs.length} words) → ${file}`);

/** A role from a "Share a role" issue: checked for balance before it is written. */
async function addRole(roleCode, credit) {
  const { decodeRole } = await import('../src/core/roles/card.js');
  const { roleFileFor, communityRoleId, readCommunityRole } = await import('../src/content/roles/community-role.js');
  const { ownBalanceProblems } = await import('../src/core/roles/balance.mjs');
  const { loadAllWords } = await import('../src/content/words/builtin/index.js');
  const card = decodeRole(roleCode);
  if (!card) {
    console.error('That code did not open. Copy the whole thing and try again.');
    process.exit(1);
  }
  const slug = slugFor(card.name);
  const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content', 'roles', 'community');
  const target = join(dir, `${slug}.json`);
  // The file is what ships, so check the card the file will become.
  const data = roleFileFor(card, credit);
  const played = readCommunityRole(data, slug);
  await loadAllWords();
  const problems = played ? ownBalanceProblems(played.card) : ['it does not read back as a role'];
  if (problems.length) {
    console.error(`Not added: this role would tip the game.\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  mkdirSync(dir, { recursive: true });
  writeNew(target, data, 'Rename the role or edit that file.');
  console.log(`added ${card.emoji} ${card.name} (plays as ${communityRoleId(slug)}) → ${target}`);
}
