// fuse.js — the lit fuse the player races. It burns down in real time; an accepted word feeds
// seconds back onto it, and a word that uses the round's banned letter burns a chunk away at
// once. When the burning front reaches the dynamite (remaining hits zero) the round is over.

/** Seconds on the fuse when a round starts, and the most it can ever hold. */
export const FUSE_START_SECONDS = 60;
export const FUSE_MAX_SECONDS = 60;
/** Seconds a banned-letter word burns away the moment it lands. */
export const BANNED_BURN_SECONDS = 5;

/** A fresh fuse, fully unburned. */
export function createFuse() {
  return { remaining: FUSE_START_SECONDS, lit: true };
}

/** Burn `seconds` away (a frame's worth, or a banned word's penalty). */
export function burn(fuse, seconds) {
  fuse.remaining = Math.max(0, fuse.remaining - seconds);
  if (fuse.remaining <= 0) fuse.lit = false;
  return fuse.remaining;
}

/** Feed seconds back onto the fuse, never past its full length. */
export function feed(fuse, seconds) {
  fuse.remaining = Math.min(FUSE_MAX_SECONDS, fuse.remaining + seconds);
  return fuse.remaining;
}

/** Seconds an accepted word of this length buys back: one per letter. */
export function secondsForWord(word) {
  return word.length;
}

/** At or below this many seconds the clock shows its warning colour. */
export const FUSE_LOW_SECONDS = 10;

/** True when the fuse is nearly spent and the clock should warn. */
export function isLow(fuse) {
  return fuse.remaining <= FUSE_LOW_SECONDS;
}

/** How much of the fuse is left, 0 (at the dynamite) to 1 (unburned). */
export function fuseFraction(fuse) {
  return fuse.remaining / FUSE_MAX_SECONDS;
}

/** True once the fuse has reached the dynamite. */
export function isSpent(fuse) {
  return fuse.remaining <= 0;
}
