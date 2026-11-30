# Community roles

Roles players shared for everybody (#153). Each one is a file at
`<name>.json`:

```json
{
  "name": "Night Owl",
  "emoji": "🦉",
  "tip": "Stay quiet, then strike.",
  "by": "Sam",
  "side": "nobody",
  "reveals": "cleared",
  "points": 2
}
```

- `icon` is optional: a Lucide icon name from `src/core/roles/icons.js`
  (such as `ghost` or `repeat`), shown instead of the emoji.
- `side` is `crew`, `imposters` or `nobody` (plays alone).
- `reveals` is optional: `cleared` (one player who is not an imposter) or
  `imposters` (who the imposters are). Leave it out for the word alone.
- `reveals` can also be `misleading`, for a crew role only: their card looks
  exactly like the Detective's, but the name they are told is innocent is an
  imposter's.
- `turnsTo` and `turnsAfter` (1 to 5), together, for a crew or imposters role
  that switches sides: from round `turnsAfter + 1` it plays for `turnsTo`.
  One that turns to the imposters is told who they are when it turns.
- `bonus` (1 to 3) is optional for a crew or imposters role: extra points on
  top of its side's win. A role that turns earns it only if the game ended
  after it turned.
- `points` (1 to 5) is only for a role that plays alone: what being voted out
  pays them. A crew or imposters role scores with its side.
- `tip` and `by` are optional. `by` is the name the sharer asked to be
  credited with. The role plays under the id `own-c-<file name>`.

To add one from a code (from the "Share a role" issue form):

```sh
npm run community -- add-role "<role code>" --by "Name to credit"
```

The tool refuses a role that would tip the game. `npm test` checks every file
here, balance included. Read the name and the line before merging: they ship
to everybody.
