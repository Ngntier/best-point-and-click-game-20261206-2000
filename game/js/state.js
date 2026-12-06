// Game state for The Last Light of Gull Rock: what Mira has done, what she
// carries, and what Old Bram remembers. One small object, owned by main.js.
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', icon: 'key' },
  oil: { id: 'oil', name: 'Oil Can', icon: 'oil' },
  matches: { id: 'matches', name: 'Matches', icon: 'matches' },
};

export function freshState() {
  return {
    // Story flags: Bram's memory reads these, so his lines change as you play.
    metBram: false,
    keyFound: false,
    doorOpen: false,
    oilFound: false,
    lampOiled: false,
    hasMatches: false,
    lampLit: false,
    won: false,
    // Inventory holds item ids in the order Mira picked them up.
    inventory: [],
    // The item Mira is holding out, ready to use on a hotspot (null = none).
    selectedItem: null,
  };
}

// A snapshot the screenshot driver can set from a ?shot= query: the game
// still plays the same story, it just starts mid-way for the picture.
export function applyShotPreset(state, preset) {
  if (preset === 'cover') {
    state.metBram = true;
    state.keyFound = true;
    state.oilFound = true;
    state.inventory = ['key', 'oil'];
  } else if (preset === 'dialogue') {
    state.metBram = true;
    state.keyFound = true;
    state.inventory = ['key'];
  } else if (preset === 'puzzle') {
    state.metBram = true;
    state.keyFound = true;
    state.doorOpen = true;
    state.oilFound = true;
    state.lampOiled = true;
    state.hasMatches = true;
    state.inventory = ['matches'];
    state.selectedItem = 'matches';
  } else if (preset === 'win') {
    state.metBram = true;
    state.keyFound = true;
    state.doorOpen = true;
    state.oilFound = true;
    state.lampOiled = true;
    state.hasMatches = true;
    state.lampLit = true;
    state.won = true;
    state.inventory = ['matches'];
  }
}
