// score.js — what a word earns. Points grow with the word's length, double when the word dares
// to use the round's banned letter, and are multiplied by the chain multiplier, which climbs by
// one for every five links the player has forged. The breakdown is returned whole so the game
// can show the player exactly what they earned and why.

/** Points per letter before any doubling or multiplier. */
export const POINTS_PER_LETTER = 10;
/** A word that uses the banned letter earns its points this many times over. */
export const BANNED_DOUBLE = 2;
/** Links per multiplier step: at 5 links the multiplier becomes x2, at 10 links x3, and so on. */
export const LINKS_PER_MULTIPLIER = 5;

/** The chain multiplier in force after `links` words have been added. */
export function multiplierForLinks(links) {
  return 1 + Math.floor(links / LINKS_PER_MULTIPLIER);
}

/** Links still needed before the multiplier climbs again. */
export function linksToNextMultiplier(links) {
  return LINKS_PER_MULTIPLIER - (links % LINKS_PER_MULTIPLIER);
}

/** True when `word` uses the round's banned letter. */
export function usesBannedLetter(word, bannedLetter) {
  return word.toUpperCase().includes(bannedLetter);
}

/**
 * Score an accepted word. `linksBefore` is how many links the chain already had, so the word is
 * scored at the multiplier its own link earns. Returns the full breakdown for the feedback popup.
 */
export function scoreWord(word, bannedLetter, linksBefore) {
  const banned = usesBannedLetter(word, bannedLetter);
  const base = word.length * POINTS_PER_LETTER;
  const doubled = banned ? base * BANNED_DOUBLE : base;
  const multiplier = multiplierForLinks(linksBefore + 1);
  return {
    points: doubled * multiplier,
    base,
    banned,
    multiplier,
  };
}
