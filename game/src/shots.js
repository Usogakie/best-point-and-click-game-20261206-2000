// shots.js — deterministic staging for screenshots: ?shot=title|explore|
// puzzle|ending puts the game in one exact, readable state, rendered at a
// fixed time so every capture is identical. Interactive play ignores it.

export function applyShot(state, shot) {
  state.shot = shot;
  state.time = 0;
  state.forceLabels = true;
  if (shot === 'title') {
    state.mode = 'title';
  } else if (shot === 'explore') {
    state.mode = 'play';
    state.hasKey = true;
    state.hasLens = true;
    state.dialogue = 'fitLens';
  } else if (shot === 'puzzle') {
    state.mode = 'play';
    state.hasKey = true;
    state.drawerOpen = true;
    state.dialogue = 'drawerOpen';
  } else if (shot === 'ending') {
    state.mode = 'ending';
    state.lampLit = true;
    state.lensFitted = true;
    state.hasKey = true;
    state.hasLens = true;
    state.dialogue = 'ending';
  }
}

export function readShotParam() {
  try {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    if (shot === 'title' || shot === 'explore' || shot === 'puzzle' || shot === 'ending') {
      return shot;
    }
  } catch (e) {
    // No location (or no params): play normally.
  }
  return null;
}
