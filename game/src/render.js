// render.js — everything FUSE draws. It reads the round's state and paints it into the page:
// the stats, the burning fuse, the banned letter, the current word, the chain of pills and the
// feedback. It never changes the game; it only shows it, so the same round always draws the
// same screen — which is what makes the staged screenshot scenes in shots.js honest.
import {
  currentWord, linkCount, nextLetter,
  REASON_NOT_A_WORD, REASON_REPEAT, REASON_TOO_SHORT, REASON_WRONG_LETTER,
} from "./chain.js";
import { fuseFraction, isLow } from "./fuse.js";
import { multiplierForLinks, usesBannedLetter } from "./score.js";

/** Every element the game draws into, gathered once. */
export function getElements(doc) {
  const byId = (id) => doc.getElementById(id);
  return {
    score: byId("stat-score"),
    links: byId("stat-links"),
    multi: byId("stat-multi"),
    best: byId("stat-best"),
    rope: byId("rope"),
    spark: byId("spark"),
    clock: byId("fuse-clock"),
    seconds: byId("fuse-seconds"),
    bannedLetter: byId("banned-letter"),
    currentWord: byId("current-word"),
    nextLetter: byId("next-letter"),
    chain: byId("chain"),
    feedback: byId("feedback"),
    form: byId("entry-form"),
    input: byId("word-input"),
    popupLayer: byId("popup-layer"),
    titleScreen: byId("title-screen"),
    overScreen: byId("over-screen"),
    finalScore: byId("final-score"),
    finalLinks: byId("final-links"),
    finalWord: byId("final-word"),
    finalChain: byId("final-chain"),
    status: byId("status"),
  };
}

/** One chain pill: first letter green (the letter it had to start with), last letter amber. */
function pill(doc, word, options) {
  const el = doc.createElement("span");
  el.className = "pill" + (options.starter ? " starter" : "") + (options.fresh ? " fresh" : "") + (options.bannedHit ? " banned-hit" : "");
  const first = doc.createElement("span");
  first.className = "first";
  first.textContent = word[0].toUpperCase();
  const last = doc.createElement("span");
  last.className = "last";
  last.textContent = word[word.length - 1].toUpperCase();
  el.append(first, doc.createTextNode(word.slice(1, -1).toUpperCase()), last);
  return el;
}

/** Draw a whole chain of words into a container, arrows between the pills. */
export function renderChainInto(doc, container, links, freshIndex, bannedLetter) {
  container.textContent = "";
  links.forEach((word, index) => {
    if (index > 0) {
      const arrow = doc.createElement("span");
      arrow.className = "link-arrow";
      arrow.textContent = "›";
      container.append(arrow);
    }
    container.append(pill(doc, word, {
      starter: index === 0,
      fresh: index === freshIndex,
      bannedHit: index > 0 && bannedLetter !== "" && usesBannedLetter(word, bannedLetter),
    }));
  });
}

/** The four numbers in the top bar; the multiplier shown is the one the next word earns. */
export function renderStats(els, round, best) {
  els.score.textContent = String(round.score);
  els.links.textContent = String(linkCount(round.chain));
  els.multi.textContent = "x" + String(multiplierForLinks(linkCount(round.chain) + 1));
  els.best.textContent = String(best);
}

/** The fuse: rope width and spark position follow the seconds left; the clock turns red low. */
export function renderFuse(els, round) {
  const fraction = fuseFraction(round.fuse);
  els.rope.style.width = "calc(" + (fraction * 100).toFixed(1) + "% - 8px)";
  els.spark.style.right = "calc(" + (fraction * 100).toFixed(1) + "% - 4px)";
  els.spark.style.left = "auto";
  els.seconds.textContent = String(Math.ceil(round.fuse.remaining));
  els.clock.classList.toggle("low", isLow(round.fuse));
}

/** The banned letter banner for this round. */
export function renderBanned(els, round) {
  els.bannedLetter.textContent = round.bannedLetter;
}

/** The current word, its last letter underlined, and the letter the player must start with. */
export function renderCurrent(els, round) {
  const word = currentWord(round.chain);
  els.currentWord.textContent = "";
  const head = els.currentWord.ownerDocument.createElement("span");
  head.textContent = word.slice(0, -1).toUpperCase();
  const tail = els.currentWord.ownerDocument.createElement("span");
  tail.className = "last-letter";
  tail.textContent = word[word.length - 1].toUpperCase();
  els.currentWord.append(head, tail);
  els.nextLetter.textContent = nextLetter(round.chain);
  els.input.placeholder = "Type a word starting with " + nextLetter(round.chain) + "…";
}

/** The player's chain, the newest pill marked fresh. */
export function renderChain(els, round, freshIndex) {
  renderChainInto(els.chain.ownerDocument, els.chain, round.chain.links, freshIndex, round.bannedLetter);
}

/** The one-line feedback under the chain: green for a link, red for a rejection. */
export function renderFeedback(els, kind, text) {
  els.feedback.className = kind;
  els.feedback.textContent = text;
  els.status.textContent = text;
}

/** Why a word was refused, in words a player understands at a glance. */
export function rejectionText(reason, attempted, round) {
  const shown = String(attempted).trim().toUpperCase();
  if (reason === REASON_TOO_SHORT) return "Too short — a word needs at least 3 letters.";
  if (reason === REASON_WRONG_LETTER) return "Wrong start — the chain needs a word beginning with " + nextLetter(round.chain) + ".";
  if (reason === REASON_REPEAT) return shown + " is already in the chain — no repeats allowed.";
  if (reason === REASON_NOT_A_WORD) return shown + " is not in the word bank. Try another.";
  return "That word cannot join the chain.";
}

/** The floating card that celebrates an accepted word, with its whole points breakdown. */
export function renderPopup(doc, els, gain) {
  const el = doc.createElement("div");
  el.className = "popup" + (gain.banned ? " banned" : "");
  const points = doc.createElement("div");
  points.className = "popup-points";
  points.textContent = "+" + gain.points + " PTS";
  const why = doc.createElement("div");
  let text = gain.word.length + " letters";
  if (gain.banned) text += " · BANNED LETTER ×2";
  if (gain.multiplier > 1) text += " · multiplier ×" + gain.multiplier;
  why.textContent = text;
  const fuseLine = doc.createElement("div");
  fuseLine.textContent = "+" + gain.fed + " sec of fuse" + (gain.burnedExtra > 0 ? " — but the banned letter burns " + gain.burnedExtra + " sec!" : "");
  el.append(points, why, fuseLine);
  els.popupLayer.append(el);
  // In screenshot mode the card must still be there when the camera looks; otherwise it
  // celebrates for a moment and clears itself away.
  if (!doc.body.classList.contains("shots")) setTimeout(() => el.remove(), 1700);
  return el;
}

/** Show one overlay ("title" or "over") or none. */
export function showOverlay(els, which) {
  els.titleScreen.classList.toggle("hidden", which !== "title");
  els.overScreen.classList.toggle("hidden", which !== "over");
}

/** Fill the game-over card from the round's summary. */
export function renderFinal(els, round, summary) {
  els.finalScore.textContent = String(summary.score);
  els.finalLinks.textContent = String(summary.links);
  els.finalWord.textContent = summary.bestWord === "" ? "—" : summary.bestWord;
  renderChainInto(els.finalChain.ownerDocument, els.finalChain, summary.chain, -1, round.bannedLetter);
}

/** Everything, in one call, for a fresh frame of the play screen. */
export function renderAll(els, round, best, freshIndex) {
  renderStats(els, round, best);
  renderFuse(els, round);
  renderBanned(els, round);
  renderCurrent(els, round);
  renderChain(els, round, freshIndex);
}
