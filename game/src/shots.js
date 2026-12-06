// shots.js — the screenshot scenes behind ?shot=title|play|double|end. Each scene builds a real
// round and plays it forward through the game's own submitWord, so what the camera sees is a
// state the rules themselves produced: a real chain, a real score, a fuse burned to a real
// fraction. Nothing is drawn by hand for the camera; render.js paints the round as always.
import { createChain } from "./chain.js";
import { burn, createFuse } from "./fuse.js";
import { PHASE_PLAYING, roundSummary, submitWord, tick } from "./round.js";
import { renderAll, renderFeedback, renderFinal, renderPopup, showOverlay } from "./render.js";

/** A round opened on a chosen starter and banned letter, in createRound's own shape. */
function stagedRound(starter, bannedLetter) {
  return {
    chain: createChain(starter),
    bannedLetter,
    fuse: createFuse(),
    score: 0,
    phase: PHASE_PLAYING,
    lastGain: null,
  };
}

/** Play words through the real rules; a refusal here means the scene script is wrong. */
function playWords(round, words) {
  for (const word of words) {
    const result = submitWord(round, word);
    if (!result.accepted) throw new Error("staged word refused: " + word + " (" + result.reason + ")");
  }
}

/** The title scene: a fresh round waits behind the how-to-play card. */
function stageTitle(els) {
  const round = stagedRound("planet", "S");
  renderAll(els, round, 0, -1);
  showOverlay(els, "title");
  return round;
}

/** The duel in full flow: eight links forged, the fuse a third gone, the next word half typed. */
function stagePlay(els) {
  const round = stagedRound("planet", "S");
  playWords(round, ["tiger", "river", "rainbow", "water", "rocket", "tulip", "piano", "ocean"]);
  burn(round.fuse, 22);
  renderAll(els, round, round.score, round.chain.links.length - 1);
  renderPopup(document, els, round.lastGain);
  renderFeedback(els, "good", "OCEAN linked — +" + round.lastGain.points + " PTS! The chain is at x2: every word now scores double.");
  els.input.value = "night";
  showOverlay(els, null);
  return round;
}

/** The greed scene: a banned-letter word has just landed — double points, and the fuse flares. */
function stageDouble(els) {
  const round = stagedRound("garden", "S");
  playWords(round, ["night", "tiger", "river", "rainbow", "walrus"]);
  burn(round.fuse, 21);
  renderAll(els, round, round.score, round.chain.links.length - 1);
  renderPopup(document, els, round.lastGain);
  renderFeedback(els, "good", "WALRUS dared the banned letter S — DOUBLE points, but 5 sec of fuse burned away!");
  showOverlay(els, null);
  return round;
}

/** The end: a nine-link chain played out in full, then the fuse allowed to reach the dynamite. */
function stageEnd(els) {
  const round = stagedRound("garden", "S");
  playWords(round, ["night", "tiger", "river", "rainbow", "walrus", "salsa", "apple", "eagle", "echo"]);
  tick(round, 999);
  renderAll(els, round, round.score, -1);
  renderFinal(els, round, roundSummary(round));
  showOverlay(els, "over");
  return round;
}

const SCENES = { title: stageTitle, play: stagePlay, double: stageDouble, end: stageEnd };

/** Stage the named scene (any other name is the title) and return its round. */
export function stageShot(name, els) {
  const scene = SCENES[name] || stageTitle;
  return scene(els);
}
