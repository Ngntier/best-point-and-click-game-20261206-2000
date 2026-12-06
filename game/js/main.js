// The Last Light of Gull Rock — entry point. Wires the hotspots, the
// inventory strip and the keyboard together, and stages screenshot states
// from a ?shot= query (cover, dialogue, puzzle, win) for the maker's shots.
import { freshState, applyShotPreset } from './state.js';
import { LINES, bramLine } from './dialogue.js';
import { renderInventory } from './inventory.js';
import { clickHotspot } from './puzzles.js';
import { showLine, renderScene } from './scene.js';

const state = freshState();
const slotsEl = document.getElementById('inventory-slots');

// Screenshot staging: ?shot=cover starts with key + oil and Bram talking;
// ?shot=dialogue shows Bram remembering the found key; ?shot=puzzle shows
// the oiled lamp with matches held out; ?shot=win shows the lit lamp.
const params = new URLSearchParams(window.location.search);
const preset = params.get('shot');
if (preset !== null) applyShotPreset(state, preset);

function refresh() {
  renderInventory(state, slotsEl, selectItem);
  renderScene(state);
}

function selectItem(id) {
  state.selectedItem = state.selectedItem === id ? null : id;
  refresh();
}

function onHotspot(hotspot) {
  const line = clickHotspot(state, hotspot, state.selectedItem);
  state.selectedItem = null;
  showLine(line);
  refresh();
}

document.querySelectorAll('.hotspot').forEach((button) => {
  button.addEventListener('click', () => onHotspot(button.dataset.hotspot));
});

// Keyboard play: Tab moves between hotspots (they are real buttons), Enter
// uses one, and 1/2/3 hold out the matching inventory item.
document.addEventListener('keydown', (event) => {
  if (event.key >= '1' && event.key <= '3') {
    const id = state.inventory[Number(event.key) - 1];
    if (id !== undefined) selectItem(id);
  }
});

document.getElementById('play-again').addEventListener('click', () => {
  const next = freshState();
  Object.assign(state, next);
  showLine(LINES.intro);
  refresh();
});

// First paint: the cover state opens with Bram's line; the win state opens
// with the lit lamp; otherwise Mira's opening line.
if (preset === 'cover') showLine(bramLine(state));
else if (preset === 'win') showLine(LINES.lampLit);
else if (preset === 'dialogue') showLine(bramLine(state));
else if (preset === 'puzzle') showLine(LINES.lampOiled);
else showLine(LINES.intro);
refresh();
