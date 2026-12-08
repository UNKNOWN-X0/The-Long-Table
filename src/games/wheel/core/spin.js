/**
 * One turn of the wheel.
 *
 * The caller seeds the random source (`mulberry32(randomSeed())` on a phone,
 * a fixed seed in a test), so a turn can be replayed and nothing here reads
 * Math.random or the clock.
 */

import { fail } from '../../../core/errors.js';
import { spinProblem } from './entries.js';

/**
 * The index of the winning entry; every entry has the same chance, however
 * many times it was typed. Refuses a list `canSpin` refuses, with its code.
 */
export function spin(entries, rng) {
  const problem = spinProblem(entries);
  if (problem) fail(problem.code, problem.params);
  return Math.floor(rng() * entries.length);
}
