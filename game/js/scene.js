// Scene rendering for The Last Light of Gull Rock: the dialogue line, the
// lamp's glow and beams when it is lit, which hotspots are solved, and the
// win banner. All of it reads the shared state object.
import { LINES } from './dialogue.js';

export function showLine(line) {
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('line');
  const statusEl = document.getElementById('status');
  speakerEl.textContent = line.speaker;
  lineEl.textContent = line.text;
  statusEl.textContent = `${line.speaker}: ${line.text}`;
}

export function renderScene(state) {
  // The lamp room: dark glass until the lamp is lit, then gold with beams.
  const glass = document.getElementById('lamp-glass');
  const core = document.getElementById('lamp-core');
  const beams = document.getElementById('beams');
  if (state.lampLit) {
    glass.setAttribute('fill', '#ffe98a');
    core.setAttribute('fill', '#fff6c9');
    beams.setAttribute('opacity', '1');
  } else {
    glass.setAttribute('fill', '#4a4a5e');
    core.setAttribute('fill', '#5a5a72');
    beams.setAttribute('opacity', '0');
  }

  // Solved hotspots get a green dot: the flowerpot once the key is found,
  // the shed once the oil is taken, the door once it stands open.
  markSolved('hs-pot', state.keyFound);
  markSolved('hs-shed', state.oilFound);
  markSolved('hs-door', state.doorOpen);
  markSolved('hs-lamp', state.lampLit);

  // The win banner appears over the scene when the light is lit.
  const banner = document.getElementById('win-banner');
  banner.hidden = !state.won;
  if (state.won) showLine(LINES.lampLit);
}

function markSolved(id, done) {
  document.getElementById(id).classList.toggle('solved', done);
}
