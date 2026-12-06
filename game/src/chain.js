// chain.js — the word chain itself: which word is current, which words are already spent, and
// whether a typed word may join the chain. A word joins when it is long enough, starts with the
// last letter of the current word, is in the bank and has not been played this round. Every
// rejection names its reason so the player always knows what went wrong.
import { isWord, MIN_WORD_LENGTH } from "./words.js";

export const REASON_TOO_SHORT = "too-short";
export const REASON_WRONG_LETTER = "wrong-letter";
export const REASON_NOT_A_WORD = "not-a-word";
export const REASON_REPEAT = "repeat";

/** A fresh chain opened by `starterWord` (cleaned, so any caller may pass it raw). */
export function createChain(starterWord) {
  const starter = String(starterWord).trim().toLowerCase();
  return {
    links: [starter],
    used: new Set([starter]),
  };
}

/** The word the next link must follow on from. */
export function currentWord(chain) {
  return chain.links[chain.links.length - 1];
}

/** The letter the next word must start with: the current word's last letter, upper case. */
export function nextLetter(chain) {
  const word = currentWord(chain);
  return word[word.length - 1].toUpperCase();
}

/** How many words the player has added (the starter does not count). */
export function linkCount(chain) {
  return chain.links.length - 1;
}

/**
 * Judge a typed word against the chain without changing it. Returns { ok: true, word } with the
 * cleaned word, or { ok: false, reason } with one of the REASON_* values.
 */
export function validateWord(chain, raw) {
  const word = String(raw).trim().toLowerCase();
  if (word.length < MIN_WORD_LENGTH) return { ok: false, reason: REASON_TOO_SHORT };
  if (!/^[a-z]+$/.test(word)) return { ok: false, reason: REASON_NOT_A_WORD };
  if (word[0].toUpperCase() !== nextLetter(chain)) return { ok: false, reason: REASON_WRONG_LETTER };
  if (chain.used.has(word)) return { ok: false, reason: REASON_REPEAT };
  if (!isWord(word)) return { ok: false, reason: REASON_NOT_A_WORD };
  return { ok: true, word };
}

/** Add a word that validateWord accepted; returns the word added. */
export function addWord(chain, word) {
  chain.links.push(word);
  chain.used.add(word);
  return word;
}

/** The longest word the player added this round, or "" when they added none. */
export function bestWord(chain) {
  let best = "";
  for (let index = 1; index < chain.links.length; index += 1) {
    if (chain.links[index].length > best.length) best = chain.links[index];
  }
  return best;
}
