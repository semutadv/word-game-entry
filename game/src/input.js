// input.js — the player's hands: the word form (type a word, ENTER or the LINK IT button) and
// the two big buttons that start and restart a round. It only reports what the player did; what
// happens next — accept, reject, shake — is main.js's call, using the round's own rules.

/**
 * Wire the controls. `handlers.submit(raw)` must return true when the word was accepted (the
 * field then clears and keeps the focus) and false when it was refused (the form shakes and
 * the typed word stays, ready to fix). `handlers.start()` begins a fresh round.
 */
export function wireControls(els, handlers) {
  els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const accepted = handlers.submit(els.input.value);
    if (accepted) {
      els.input.value = "";
    } else {
      els.form.classList.remove("shake");
      void els.form.offsetWidth;
      els.form.classList.add("shake");
      els.input.select();
    }
    els.input.focus();
  });
  const start = (event) => {
    event.preventDefault();
    handlers.start();
    els.input.focus();
  };
  document.getElementById("start-button").addEventListener("click", start);
  document.getElementById("again-button").addEventListener("click", start);
}

/** True while an overlay (title or game over) is what the player is looking at. */
export function overlayShowing(els) {
  return !els.titleScreen.classList.contains("hidden") || !els.overScreen.classList.contains("hidden");
}
