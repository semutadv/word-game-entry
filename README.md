[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/semutadv/word-game-entry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/semutadv/word-game-entry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# BACKWORDS — the backwards word game

An entry for the make.fun competition **Build a Word Game People Want to Play**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`, $100 pot, 10 places).

**BACKWORDS** turns reading itself into the game. Words slide in from the right spelled
**backwards** — NEDRAG, TEKCOR, REDNUHT — and drift toward a wall on the left. Read one in
reverse, type it the right way round (**GARDEN**), and it bursts for ten points a letter.
Let a word reach the wall and it costs one of your three lives. Three lives gone: the wall
wins.

## The twists

- **Reading backwards is the skill.** There is no anagram to unscramble and no grid to
  search: the word is whole, just written in reverse, and it will not wait for you.
- **Streak flame.** Four correct words in a row light the flame and every word pays **x2**;
  keep the streak burning for x3, x4, up to **x5**. One word past you and the flame dies.
- **Speed and blur.** Every 8 words burst raises the level — the words slide faster and
  arrive blurrier. The word you start typing sharpens back into focus, so committing to a
  word is how you get to read it.

Feedback is instant and spelled out: a burst word names itself and its points, a word that
slips past tells you what it was, and a wrong guess on Enter says so plainly.

## Play it

Serve the game folder with any static server and open it in desktop Chrome — no build step,
no network:

```
node serve.ts        # then open http://localhost:8080
```

Click **START READING BACKWARDS**, then just type — the keyboard is the whole controller.
The title screen inside the game carries the full how-to-play.

## How it is built

- `game/` — the game itself, three files with one job each: `index.html` (the page: HUD,
  track, typing console, and the title and game-over screens), `style.css` (the look), and
  two modules — `words.js` (the 2,147-word bank plus the reversing and word-picking
  helpers) and `game.js` (state, the track, typing, scoring, the screens, and the
  screenshot scenes).
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and writes the
  dossier with the vendored library in `vendor/` (copied unchanged from the bounty kit).
- `screenshots/` — four real renders of the game in a browser: the how-to-play screen, a
  backwards duel in flow, the streak flame lit at x3, and the wall winning.

MIT licensed — see `LICENSE`.
