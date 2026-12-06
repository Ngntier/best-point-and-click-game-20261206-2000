// Inventory for The Last Light of Gull Rock: the strip at the bottom of the
// screen, what Mira carries, and which item she is holding out to use.
// Icons are small inline SVGs drawn here, so the game loads no image files.
import { ITEMS } from './state.js';

const ICONS = {
  key: `<svg class="inv-icon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="14" cy="20" r="9" fill="none" stroke="#ffd98a" stroke-width="4"/><rect x="21" y="17" width="15" height="6" rx="2" fill="#ffd98a"/><rect x="30" y="23" width="4" height="7" fill="#ffd98a"/><rect x="35" y="23" width="3" height="5" fill="#ffd98a"/></svg>`,
  oil: `<svg class="inv-icon" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 16 h14 v18 a2 2 0 0 1 -2 2 h-10 a2 2 0 0 1 -2 -2 Z" fill="#c0392b"/><path d="M24 16 L32 8 l3 3 -6 8 Z" fill="#8a8a9e"/><rect x="12" y="10" width="8" height="6" rx="2" fill="#8a8a9e"/><circle cx="17" cy="26" r="4" fill="#ffd98a"/></svg>`,
  matches: `<svg class="inv-icon" viewBox="0 0 40 40" aria-hidden="true"><rect x="10" y="12" width="20" height="18" rx="3" fill="#e8d9b0" stroke="#8a6f4d" stroke-width="2"/><rect x="14" y="16" width="3" height="12" fill="#f2c230"/><rect x="19" y="16" width="3" height="12" fill="#f2c230"/><circle cx="15.5" cy="14" r="2.4" fill="#c0392b"/><circle cx="20.5" cy="14" r="2.4" fill="#c0392b"/></svg>`,
};

// Draw the strip: three slots, filled ones clickable to select the item.
export function renderInventory(state, slotsEl, onSelect) {
  slotsEl.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const slot = document.createElement('button');
    slot.type = 'button';
    const id = state.inventory[i];
    if (id === undefined) {
      slot.className = 'inv-slot empty';
      slot.textContent = 'empty pocket';
      slot.disabled = true;
    } else {
      const item = ITEMS[id];
      slot.className = 'inv-slot filled' + (state.selectedItem === id ? ' selected' : '');
      slot.innerHTML = `${ICONS[item.icon]}<span class="inv-name">${item.name}</span>`;
      slot.setAttribute('aria-label', `${item.name}, press to ${state.selectedItem === id ? 'put away' : 'hold out'}`);
      slot.addEventListener('click', () => onSelect(id));
    }
    slotsEl.appendChild(slot);
  }
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((held) => held !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}
