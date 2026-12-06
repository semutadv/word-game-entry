[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/semutadv/word-game-entry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/semutadv/word-game-entry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# FUSE — the word-chain duel

An entry for the make.fun competition **Build a Word Game People Want to Play**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`, $100 pot, 10 places).

**FUSE** is a word-chain duel against a lit fuse. A starter word is on the table and a fuse is
burning toward a bundle of dynamite. Every word you play must **start with the last letter of
the word before it** — PLANET ends in T, so TIGER can follow. Each linked word buys back fuse
(one second per letter), so long words keep you alive. When the spark reaches the dynamite,
the round ends: **BOOM**.

## The twists

- **Banned letter.** One letter is banned each round. A word containing it scores **double** —
  but burns **5 seconds** of fuse the moment it lands. Greed or safety: your call, every word.
- **Chain multiplier.** Every 5 links the multiplier climbs — x2, x3, x4… Long chains score big.
- **No repeats.** A word can be played only once per round, so the easy outs run dry.

Feedback is instant and spelled out: an accepted word flies into the chain with its full
points breakdown (+points, why, and what it did to the fuse); a refused word shakes the form
and says exactly why — wrong starting letter, not in the word bank, already played, too short.

## Play it

Serve the game folder with any static server and open it in desktop Chrome — no build step,
no network:

```
node serve.ts        # then open http://localhost:8080
```

Type a word and press **ENTER** (or click **LINK IT**). The title screen inside the game
carries the full how-to-play.

## How it is built

- `game/` — the game itself: `index.html`, `style.css`, and one-job-each modules in
  `game/src/` — `words.js` (the 2,396-word bank), `chain.js` (chain rules), `fuse.js` (the
  timer), `score.js` (points), `round.js` (a round of play), `render.js` (all drawing),
  `input.js` (the controls), `shots.js` (the screenshot scenes) and `main.js` (boot and the
  game loop). The word bank is two long lines of data inside `words.js` on purpose.
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and writes the
  dossier with the vendored library in `vendor/` (copied unchanged from the bounty kit).
- `screenshots/` — four real renders of the game in a browser: the how-to-play screen, a
  duel in full flow, a banned-letter double, and the BOOM.

MIT licensed — see `LICENSE`.
