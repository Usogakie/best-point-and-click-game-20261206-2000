// state.js — the keeper's story state: flags, inventory, and the puzzle chain.
// One scene, one chain: brass key -> sea-chest -> glass lens -> oil lamp -> dawn.

export function createState() {
  return {
    mode: 'title', // 'title' | 'play' | 'ending'
    shot: null, // 'title' | 'explore' | 'puzzle' | 'ending' | null
    time: 0,
    hasKey: false,
    drawerOpen: false,
    hasLens: false,
    lensFitted: false,
    lampLit: false,
    gullClicks: 0,
    moves: 0,
    dialogue: 'intro',
    hovered: null,
    selected: 0,
    muted: false,
    forceLabels: false,
    ending: false,
  };
}

export function inventoryItems(state) {
  const items = [];
  if (state.hasKey) items.push('key');
  if (state.hasLens) items.push('lens');
  return items;
}

// Run one hotspot use. Returns what the game should say and play.
export function doHotspot(state, id) {
  state.moves += 1;
  if (id === 'key') {
    if (state.hasKey) return { dialogue: 'keyAgain', sound: 'click' };
    state.hasKey = true;
    return { dialogue: 'keyTaken', sound: 'pickup' };
  }
  if (id === 'drawer') {
    if (!state.hasKey) return { dialogue: 'drawerLocked', sound: 'locked' };
    if (!state.drawerOpen) {
      state.drawerOpen = true;
      return { dialogue: 'drawerOpen', sound: 'pickup' };
    }
    if (!state.hasLens) {
      state.hasLens = true;
      return { dialogue: 'lensTaken', sound: 'pickup' };
    }
    return { dialogue: 'drawerEmpty', sound: 'click' };
  }
  if (id === 'lamp') {
    if (!state.hasLens && !state.lensFitted) {
      return { dialogue: 'lampNoLens', sound: 'locked' };
    }
    if (!state.lensFitted) {
      state.lensFitted = true;
      state.hasLens = false;
      return { dialogue: 'lensFitted', sound: 'lamp' };
    }
    if (!state.lampLit) {
      state.lampLit = true;
      state.ending = true;
      return { dialogue: 'lampLit', sound: 'dawn', ending: true };
    }
    return { dialogue: 'lampAlready', sound: 'click' };
  }
  if (id === 'gull') {
    state.gullClicks += 1;
    if (state.gullClicks === 1) return { dialogue: 'gullFirst', sound: 'gull' };
    return { dialogue: 'gullAgain', sound: 'gull' };
  }
  return { dialogue: 'intro', sound: 'click' };
}

export function puzzleProgress(state) {
  let done = 0;
  if (state.hasKey) done += 1;
  if (state.drawerOpen) done += 1;
  if (state.hasLens || state.lensFitted) done += 1;
  if (state.lensFitted) done += 1;
  if (state.lampLit) done += 1;
  return { done, total: 5 };
}
