/**
 * The wheel's refusals, as codes.
 *
 * Same rule as `src/core/errors.js`: a code, never a sentence, so each phone
 * says it in its own language. They live here, not in the engine's list,
 * because the engine's codes are Imposter's and each one needs a string in
 * every language; these get theirs with the screen (#204). The `wheel`
 * prefix keeps them from ever colliding with an engine code in the strings.
 * They are thrown as the engine's `GameError`, with the limit as `params`.
 */

export const TOO_FEW = 'wheelTooFew';
export const TOO_MANY = 'wheelTooMany';
