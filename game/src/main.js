// main.js — FUSE's boot and heartbeat. It owns the round in play, the best score, the animation
// loop that burns the fuse, and the hand-off between the player's words (input.js), the rules
// (round.js) and the screen (render.js). Opened with ?shot=<scene> it instead stages that
// screenshot scene and holds it still for the camera.
import { overlayShowing, wireControls } from "./input.js";
import { createRound, roundSummary, submitWord, tick } from "./round.js";
import { linksToNextMultiplier } from "./score.js";
import {
  getElements, rejectionText, renderAll, renderFeedback, renderFinal, renderFuse, renderPopup, showOverlay,
} from "./render.js";
import { stageShot } from "./shots.js";

const els = getElements(document);
const BEST_KEY = "fuse-best-score";

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // A browser that refuses storage still plays; the best score just lasts the session.
  }
}

let best = loadBest();
let round = createRound(Math.random);
let playing = false;

function startRound() {
  round = createRound(Math.random);
  playing = true;
  showOverlay(els, null);
  renderAll(els, round, best, -1);
  renderFeedback(els, "", "The fuse is lit! The chain opens with " + round.chain.links[0].toUpperCase() + " — your word starts with " + round.chain.links[0].slice(-1).toUpperCase() + ".");
}

function endRound() {
  playing = false;
  if (round.score > best) {
    best = round.score;
    saveBest(best);
  }
  renderAll(els, round, best, -1);
  renderFinal(els, round, roundSummary(round));
  showOverlay(els, "over");
}

function handleSubmit(raw) {
  if (!playing) return false;
  const result = submitWord(round, raw);
  if (!result.accepted) {
    renderFeedback(els, "bad", rejectionText(result.reason, raw, round));
    return false;
  }
  renderAll(els, round, best, round.chain.links.length - 1);
  renderPopup(document, els, round.lastGain);
  const links = round.chain.links.length - 1;
  const toGo = linksToNextMultiplier(links);
  renderFeedback(els, "good", result.word.toUpperCase() + " linked — +" + result.points + " PTS! " + toGo + (toGo === 1 ? " more link" : " more links") + " to x" + (result.multiplier + 1) + ".");
  if (round.phase !== "playing") endRound();
  return true;
}

const shotName = new URLSearchParams(location.search).get("shot");
if (shotName !== null) {
  document.body.classList.add("shots");
  round = stageShot(shotName, els);
} else {
  wireControls(els, { submit: handleSubmit, start: startRound });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && overlayShowing(els)) startRound();
  });
  renderAll(els, round, best, -1);
  renderFeedback(els, "", "Press LIGHT THE FUSE, then keep the chain alive.");
  showOverlay(els, "title");

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (playing && round.phase === "playing") {
      if (tick(round, dt)) endRound();
      else renderFuse(els, round);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
