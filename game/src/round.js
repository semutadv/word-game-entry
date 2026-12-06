// round.js — one round of FUSE: a chain, a fuse and a score, played by the rules in chain.js,
// fuse.js and score.js. This module owns the round's state and the two things that can happen to
// it: the player submits a word, or time passes. It knows nothing of the page; render.js draws
// what it holds and input.js feeds it words.
import { addWord, bestWord, createChain, linkCount, validateWord } from "./chain.js";
import { BANNED_BURN_SECONDS, burn, createFuse, feed, isSpent, secondsForWord } from "./fuse.js";
import { multiplierForLinks, scoreWord } from "./score.js";
import { randomBannedLetter, randomStarter } from "./words.js";

export const PHASE_PLAYING = "playing";
export const PHASE_OVER = "over";

/** Open a new round: a fresh starter word, a fresh banned letter, a full fuse, no score. */
export function createRound(random) {
  return {
    chain: createChain(randomStarter(random)),
    bannedLetter: randomBannedLetter(random),
    fuse: createFuse(),
    score: 0,
    phase: PHASE_PLAYING,
    lastGain: null,
  };
}

/** The multiplier the next accepted word will be scored at. */
export function currentMultiplier(round) {
  return multiplierForLinks(linkCount(round.chain) + 1);
}

/**
 * Play a typed word. On acceptance the chain grows, the score climbs and the fuse is fed (or,
 * for a banned-letter word, fed and then burned). The returned object carries everything the
 * feedback needs: the points breakdown on a hit, or the rejection reason on a miss.
 */
export function submitWord(round, raw) {
  if (round.phase !== PHASE_PLAYING) return { accepted: false, reason: "over" };
  const verdict = validateWord(round.chain, raw);
  if (!verdict.ok) return { accepted: false, reason: verdict.reason };
  const word = verdict.word;
  const gained = scoreWord(word, round.bannedLetter, linkCount(round.chain));
  addWord(round.chain, word);
  round.score += gained.points;
  const fed = secondsForWord(word);
  feed(round.fuse, fed);
  let burnedExtra = 0;
  if (gained.banned) {
    burn(round.fuse, BANNED_BURN_SECONDS);
    burnedExtra = BANNED_BURN_SECONDS;
  }
  round.lastGain = { word, ...gained, fed, burnedExtra };
  if (isSpent(round.fuse)) round.phase = PHASE_OVER;
  return { accepted: true, word, ...gained, fed, burnedExtra };
}

/** Let time pass; returns true on the frame the fuse reaches the dynamite. */
export function tick(round, seconds) {
  if (round.phase !== PHASE_PLAYING) return false;
  burn(round.fuse, Math.max(0, seconds || 0));
  if (isSpent(round.fuse)) {
    round.phase = PHASE_OVER;
    return true;
  }
  return false;
}

/** The round's final numbers, for the game-over screen. */
export function roundSummary(round) {
  return {
    score: round.score,
    links: linkCount(round.chain),
    bestWord: bestWord(round.chain),
    chain: [...round.chain.links],
  };
}
