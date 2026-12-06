// Dialogue for The Last Light of Gull Rock: every line the game speaks, and
// Old Bram's memory — the same hotspot answers differently as the story moves.
export const LINES = {
  intro: {
    speaker: 'MIRA',
    text: 'Dusk is falling over Gull Rock, and the lighthouse lamp is dark. The Meridian is due before the storm — I have to light it.',
  },
  bramFirst: {
    speaker: 'OLD BRAM',
    text: 'The light’s gone out, Mira — and the Meridian’s due before the storm. The cottage door’s locked and I’ve lost the key… check where the geraniums grow.',
  },
  bramAfterKey: {
    speaker: 'OLD BRAM',
    text: 'You found it! I knew those geraniums were good for something. Now open the cottage door, quick — the lamp room is up the tower stairs.',
  },
  bramAfterDoor: {
    speaker: 'OLD BRAM',
    text: 'The lamp’s dry as a bone, girl. There’s oil in the tool shed — mind the rusty hinge, it bites.',
  },
  bramAfterOil: {
    speaker: 'OLD BRAM',
    text: 'Take my matches, Mira — strike one on the lamp and bring her home. I lit this light forty years; tonight it’s yours.',
  },
  bramAfterWin: {
    speaker: 'OLD BRAM',
    text: 'There she burns! The Meridian will see us now. You did it, Mira — Gull Rock has a keeper again.',
  },
  doorLocked: {
    speaker: 'MIRA',
    text: 'Locked tight. Bram’s key must be around here somewhere — he always loses it near the flowers.',
  },
  doorUnlocked: {
    speaker: 'MIRA',
    text: 'The key turns! The stairs wind up to the lamp room — but the lamp itself is still dark.',
  },
  potFound: {
    speaker: 'MIRA',
    text: 'Something glints in the soil — the brass key! Bram was right: the geraniums were keeping it safe.',
  },
  potEmpty: {
    speaker: 'MIRA',
    text: 'Just geraniums now. The key is in my pocket where it belongs.',
  },
  shedFound: {
    speaker: 'MIRA',
    text: 'Oil can, half full — just enough for one good burn. The lamp will drink this gladly.',
  },
  shedEmpty: {
    speaker: 'MIRA',
    text: 'The shed is empty now, just cobwebs and the smell of old rope.',
  },
  lampDry: {
    speaker: 'MIRA',
    text: 'The lamp is dry. No flame will catch here until it’s oiled — Bram said the oil is in the shed.',
  },
  lampOiled: {
    speaker: 'MIRA',
    text: 'Oiled and gleaming. It just needs a flame now — Bram keeps matches in his coat.',
  },
  lampLit: {
    speaker: 'MIRA',
    text: 'The wick catches! Light floods the sea — the Meridian will see Gull Rock tonight.',
  },
  wrongItem: {
    speaker: 'MIRA',
    text: 'That won’t work here. Every tool has its place on Gull Rock.',
  },
  needDoorFirst: {
    speaker: 'MIRA',
    text: 'The lamp room is up the tower stairs, behind the cottage door. I can’t reach it from out here.',
  },
};

// Pick Bram's line from what he remembers about Mira's progress.
export function bramLine(state) {
  if (state.won) return LINES.bramAfterWin;
  if (state.lampOiled) return LINES.bramAfterOil;
  if (state.doorOpen) return LINES.bramAfterDoor;
  if (state.keyFound) return LINES.bramAfterKey;
  return LINES.bramFirst;
}
