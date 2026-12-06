// Puzzles for The Last Light of Gull Rock: what happens when Mira clicks a
// hotspot, with or without an inventory item held out. The story solves in
// order — key, door, oil, lamp, matches — never by combining everything
// with everything. Returns the dialogue line to show.
import { LINES, bramLine } from './dialogue.js';
import { addItem, removeItem } from './inventory.js';

export function clickHotspot(state, hotspot, heldItem) {
  // Using an item on a hotspot: only the right tool answers.
  if (heldItem !== null) return useItemOn(state, hotspot, heldItem);

  switch (hotspot) {
    case 'bram': {
      const line = bramLine(state);
      state.metBram = true;
      if (state.lampOiled && !state.hasMatches) {
        // Bram remembers the oiled lamp and hands over his matches.
        state.hasMatches = true;
        addItem(state, 'matches');
      }
      return line;
    }
    case 'door': {
      if (state.doorOpen) return LINES.doorUnlocked;
      return LINES.doorLocked;
    }
    case 'pot': {
      if (state.keyFound) return LINES.potEmpty;
      state.keyFound = true;
      addItem(state, 'key');
      return LINES.potFound;
    }
    case 'shed': {
      if (state.oilFound) return LINES.shedEmpty;
      state.oilFound = true;
      addItem(state, 'oil');
      return LINES.shedFound;
    }
    case 'lamp': {
      if (state.lampLit) return LINES.lampLit;
      if (!state.doorOpen) return LINES.needDoorFirst;
      if (state.lampOiled) return LINES.lampOiled;
      return LINES.lampDry;
    }
    default:
      return LINES.intro;
  }
}

function useItemOn(state, hotspot, item) {
  if (item === 'key' && hotspot === 'door' && !state.doorOpen) {
    state.doorOpen = true;
    removeItem(state, 'key');
    return LINES.doorUnlocked;
  }
  if (item === 'oil' && hotspot === 'lamp') {
    if (!state.doorOpen) return LINES.needDoorFirst;
    if (state.lampOiled) return LINES.lampOiled;
    state.lampOiled = true;
    removeItem(state, 'oil');
    return LINES.lampOiled;
  }
  if (item === 'matches' && hotspot === 'lamp') {
    if (!state.doorOpen) return LINES.needDoorFirst;
    if (!state.lampOiled) return LINES.lampDry;
    if (!state.lampLit) {
      state.lampLit = true;
      state.won = true;
      removeItem(state, 'matches');
      return LINES.lampLit;
    }
    return LINES.lampLit;
  }
  return LINES.wrongItem;
}
