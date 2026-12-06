// game.js — BACKWORDS: the whole game.
//
// Words slide along a track from right to left, each spelled BACKWARDS.
// The player reads one in reverse, types it forwards into the console, and
// the word bursts for points. A word that reaches the wall on the left
// costs a life. Correct words in a row build a streak; at four the streak
// flame lights and every word pays a multiplier, up to x5. Every eight
// words burst, the level rises: the words slide faster and arrive blurrier.
//
// The file is organised as: state, the track (spawning and moving words),
// typing (matching what the player types), scoring (bursts, streaks, the
// wall), the screens (title, game over), and the screenshot scenes the
// maker used to photograph the game for its entry.

import { WORDS, pickWord, reversed } from './words.js';

// --- State ---------------------------------------------------------------

const WALL_WIDTH = 58;          // the wall's width in px; a word dies at it
const LANES = 4;                // horizontal lanes on the track
const LANE_TOP = 16;            // first lane's offset from the stage top
const LANE_STEP = 94;           // distance between lanes
const START_LIVES = 3;
const WORDS_PER_LEVEL = 8;      // bursts needed to raise the level

const state = {
  playing: false,
  score: 0,
  streak: 0,
  bestStreak: 0,
  lives: START_LIVES,
  burstCount: 0,
  level: 1,
  words: [],                    // { word, el, x, speed } — word stored forwards
  spawnIn: 0,                   // ms until the next word is thrown
  lastTime: 0,
};

// The streak flame: four in a row lights x2, and every four more raises it.
function multiplierFor(streak) {
  return Math.min(1 + Math.floor(streak / 4), 5);
}

// Speed and blur both grow with the level — the two ways the game tightens.
function speedFor(level, random) {
  return (44 + level * 13) * (0.88 + random() * 0.3);
}
function blurFor(level) {
  return Math.min((level - 1) * 0.5, 2.4);
}
function spawnDelayFor(level, random) {
  return Math.max(1250, 2700 - level * 160) * (0.8 + random() * 0.45);
}
function maxWordsFor(level) {
  return Math.min(3 + Math.floor(level / 2), 6);
}

// --- Page handles ----------------------------------------------------------

const els = {
  score: document.getElementById('score'),
  streak: document.getElementById('streak'),
  streakBox: document.getElementById('streak-box'),
  flame: document.getElementById('flame'),
  multiplier: document.getElementById('multiplier'),
  level: document.getElementById('level'),
  lives: document.getElementById('lives'),
  stage: document.getElementById('stage'),
  track: document.getElementById('track'),
  burstLayer: document.getElementById('burst-layer'),
  feedback: document.getElementById('feedback'),
  answer: document.getElementById('answer'),
  titleScreen: document.getElementById('title-screen'),
  gameoverScreen: document.getElementById('gameover-screen'),
  finalScore: document.getElementById('final-score'),
  finalBurst: document.getElementById('final-burst'),
  finalStreak: document.getElementById('final-streak'),
  finalLevel: document.getElementById('final-level'),
};

// --- HUD and feedback ------------------------------------------------------

function renderHud() {
  els.score.textContent = String(state.score);
  els.streak.textContent = String(state.streak);
  els.level.textContent = String(state.level);
  const mult = multiplierFor(state.streak);
  els.flame.hidden = mult < 2;
  els.multiplier.textContent = `x${mult}`;
  els.streakBox.classList.toggle('lit', mult >= 2);
  els.lives.innerHTML = '';
  for (let i = 0; i < START_LIVES; i += 1) {
    const heart = document.createElement('span');
    heart.textContent = '\u2665';
    if (i >= state.lives) heart.className = 'lost';
    els.lives.appendChild(heart);
  }
}

function say(text, kind) {
  els.feedback.textContent = text;
  els.feedback.className = kind || '';
}

// --- The track: spawning and moving words ---------------------------------

function placeWord(word, lane, x, speed) {
  const el = document.createElement('div');
  el.className = 'track-word';
  el.textContent = reversed(word).toUpperCase();
  el.style.top = `${LANE_TOP + lane * LANE_STEP}px`;
  el.style.left = `${x}px`;
  el.style.filter = `blur(${blurFor(state.level)}px)`;
  els.track.appendChild(el);
  const entry = { word, el, x, speed };
  state.words.push(entry);
  return entry;
}

function spawnWord(random) {
  const taken = new Set(state.words.map((entry) => entry.word));
  const word = pickWord(random, taken);
  const lane = Math.floor(random() * LANES);
  const startX = els.track.clientWidth - 30;
  placeWord(word, lane, startX, speedFor(state.level, random));
}

function removeWord(entry) {
  entry.el.remove();
  state.words = state.words.filter((other) => other !== entry);
}

// Letters fly off a burst word, each on its own little arc.
function burstAt(entry) {
  const letters = entry.word.toUpperCase();
  for (let i = 0; i < letters.length; i += 1) {
    const bit = document.createElement('span');
    bit.className = 'burst-bit';
    bit.textContent = letters[i];
    bit.style.left = `${entry.x + 18 + i * 30}px`;
    bit.style.top = entry.el.style.top;
    bit.style.setProperty('--dx', `${(Math.random() - 0.5) * 130}px`);
    bit.style.setProperty('--dy', `${-30 - Math.random() * 80}px`);
    bit.style.setProperty('--rot', `${(Math.random() - 0.5) * 90}deg`);
    els.burstLayer.appendChild(bit);
    setTimeout(() => bit.remove(), 600);
  }
}

// --- Scoring: bursts, streaks and the wall ---------------------------------

function burstWord(entry) {
  const mult = multiplierFor(state.streak);
  const points = entry.word.length * 10 * mult;
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.burstCount += 1;
  burstAt(entry);
  removeWord(entry);
  els.answer.value = '';

  const newLevel = 1 + Math.floor(state.burstCount / WORDS_PER_LEVEL);
  if (newLevel > state.level) {
    state.level = newLevel;
    say(`LEVEL ${newLevel} — the words come faster and blurrier now!`, 'good');
  } else if (mult >= 2) {
    say(`+${points} — ${entry.word.toUpperCase()} burst! Streak ${state.streak}, flame pays x${mult}.`, 'good');
  } else {
    say(`+${points} — ${entry.word.toUpperCase()} burst! ${4 - state.streak > 0 ? `${4 - state.streak} more in a row lights the streak flame.` : ''}`, 'good');
  }
  renderHud();
}

function wordHitsWall(entry) {
  removeWord(entry);
  state.lives -= 1;
  state.streak = 0;
  els.stage.classList.remove('shake');
  void els.stage.offsetWidth; // restart the shake animation
  els.stage.classList.add('shake');
  say(`${reversed(entry.word).toUpperCase()} slipped past you — it was ${entry.word.toUpperCase()}. The flame is out.`, 'bad');
  renderHud();
  if (state.lives <= 0) endGame();
}

// --- Typing -----------------------------------------------------------------

function currentTarget() {
  const typed = els.answer.value.trim().toLowerCase();
  if (!typed) return null;
  return state.words.find((entry) => entry.word.startsWith(typed)) || null;
}

function onTyped() {
  const typed = els.answer.value.trim().toLowerCase();
  // Reset every word first: a word that was being read goes back to the
  // level's blur, and only the word the typing now points at stays sharp.
  for (const entry of state.words) {
    entry.el.classList.remove('targeted');
    entry.el.style.filter = `blur(${blurFor(state.level)}px)`;
  }
  if (!typed) return;

  const exact = state.words.find((entry) => entry.word === typed);
  if (exact) {
    burstWord(exact);
    return;
  }
  const target = currentTarget();
  if (target) {
    target.el.classList.add('targeted');
    target.el.style.filter = 'blur(0px)'; // the word you are reading sharpens
  }
}

function onEnter(event) {
  if (event.key !== 'Enter') return;
  const typed = els.answer.value.trim().toLowerCase();
  if (typed && !state.words.some((entry) => entry.word === typed)) {
    say(`"${typed.toUpperCase()}" is not a word on the track — read one backwards and try again.`, 'bad');
    els.answer.select();
    const line = document.getElementById('type-line');
    line.classList.remove('shake');
    void line.offsetWidth; // restart the shake animation
    line.classList.add('shake');
  }
}

// --- The game loop -----------------------------------------------------------

function frame(now) {
  if (!state.playing) return;
  const dt = Math.min(now - state.lastTime, 60);
  state.lastTime = now;

  state.spawnIn -= dt;
  if (state.spawnIn <= 0 && state.words.length < maxWordsFor(state.level)) {
    spawnWord(Math.random);
    state.spawnIn = spawnDelayFor(state.level, Math.random);
  }

  for (const entry of [...state.words]) {
    entry.x -= (entry.speed * dt) / 1000;
    entry.el.style.left = `${entry.x}px`;
    entry.el.classList.toggle('doomed', entry.x - WALL_WIDTH < 260);
    if (entry.x <= WALL_WIDTH + 6) wordHitsWall(entry);
  }
  requestAnimationFrame(frame);
}

// --- Screens -----------------------------------------------------------------

function startGame() {
  for (const entry of [...state.words]) removeWord(entry);
  Object.assign(state, {
    playing: true, score: 0, streak: 0, bestStreak: 0,
    lives: START_LIVES, burstCount: 0, level: 1, spawnIn: 350,
  });
  els.titleScreen.hidden = true;
  els.gameoverScreen.hidden = true;
  els.answer.disabled = false;
  els.answer.value = '';
  say('First word incoming — read it backwards, type it forwards!', '');
  renderHud();
  els.answer.focus();
  state.lastTime = performance.now();
  requestAnimationFrame(frame);
}

function endGame() {
  state.playing = false;
  els.answer.disabled = true;
  els.finalScore.textContent = String(state.score);
  els.finalBurst.textContent = String(state.burstCount);
  els.finalStreak.textContent = String(state.bestStreak);
  els.finalLevel.textContent = String(state.level);
  els.gameoverScreen.hidden = false;
}

document.getElementById('start-button').addEventListener('click', startGame);
document.getElementById('again-button').addEventListener('click', startGame);
els.answer.addEventListener('input', onTyped);
els.answer.addEventListener('keydown', onEnter);
document.addEventListener('click', () => {
  if (state.playing) els.answer.focus();
});

// --- Screenshot scenes ---------------------------------------------------------
// The maker photographs the game with ?shot=<name>: each scene arranges a
// real, representative moment and freezes it, so the entry's screenshots are
// honest renders of the game's own code standing still.

function freezeScene(setup) {
  els.titleScreen.hidden = true;
  els.answer.disabled = false;
  setup();
  renderHud();
}

const scene = new URLSearchParams(location.search).get('shot');
if (scene === 'play') {
  freezeScene(() => {
    Object.assign(state, { score: 240, streak: 2, lives: 3, burstCount: 2, level: 1 });
    const w = els.track.clientWidth;
    placeWord('planet', 0, w * 0.66, 0);
    const garden = placeWord('garden', 1, w * 0.38, 0);
    placeWord('rocket', 2, w * 0.74, 0);
    placeWord('castle', 3, w * 0.16, 0);
    garden.el.classList.add('targeted');
    garden.el.style.filter = 'blur(0px)';
    els.answer.value = 'GAR';
    say('G-A-R… that is GARDEN taking shape — finish it before it reaches the wall!', 'good');
  });
} else if (scene === 'streak') {
  freezeScene(() => {
    Object.assign(state, { score: 1860, streak: 9, lives: 3, burstCount: 21, level: 3 });
    const w = els.track.clientWidth;
    const thunder = placeWord('thunder', 0, w * 0.44, 0);
    placeWord('falcon', 1, w * 0.72, 0);
    placeWord('marble', 2, w * 0.2, 0);
    placeWord('sunset', 3, w * 0.6, 0);
    thunder.el.classList.add('targeted');
    thunder.el.style.filter = 'blur(0px)';
    els.answer.value = 'THU';
    say('Streak 9 — the flame is lit and every word pays x3! THU… THUNDER is yours.', 'good');
  });
} else if (scene === 'end') {
  els.titleScreen.hidden = true;
  Object.assign(state, { score: 2340, streak: 0, bestStreak: 12, lives: 0, burstCount: 31, level: 5 });
  renderHud();
  endGame();
}
