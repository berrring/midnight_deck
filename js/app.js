import { DeckAudio } from './audio.js';
import { PRESETS, PROGRESSIONS, THEMES } from './data.js';
import { Pomodoro } from './timer.js';
import { SceneVisuals } from './visuals.js';

let themeId = 'cyan';
const root = document.documentElement;
const setTheme = (id) => {
  themeId = id; const t = THEMES[id];
  root.style.setProperty('--accent', t.accent); root.style.setProperty('--accent-2', t.accent2);
  document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.th === id));
};

const audio = new DeckAudio(
  (ch) => (document.getElementById('chordLabel').textContent = `CHORD: ${ch}`),
  (f) => (visuals.flash = f),
);
const visuals = new SceneVisuals(document.getElementById('scene'), document.getElementById('spec'), (b) => audio.fft(b));
visuals.start(() => THEMES[themeId]);

const faders = document.getElementById('faders');
const channels = [['master','MSTR'],['rain','RAIN'],['thunder','THDR'],['vinyl','VNYL'],['chords','KEYS']];
const inputs = {};
channels.forEach(([k, lbl]) => {
  const col = document.createElement('label'); col.className = 'fader-col';
  const val = document.createElement('span'); val.className = 'label mono'; val.textContent = Math.round(audio.mix[k] * 100);
  const inp = document.createElement('input'); inp.type = 'range'; inp.min = 0; inp.max = 1; inp.step = 0.01; inp.value = audio.mix[k];
  inp.oninput = () => {
    audio.mix[k] = Number(inp.value); val.textContent = Math.round(audio.mix[k] * 100);
    if (k === 'rain') visuals.rainLevel = audio.mix.rain; audio.apply();
  };
  inputs[k] = { inp, val };
  const nm = document.createElement('span'); nm.className = 'label'; nm.textContent = lbl;
  col.append(val, inp, nm); faders.append(col);
});

const progList = document.getElementById('progList');
Object.entries(PROGRESSIONS).forEach(([id, p]) => {
  const b = document.createElement('button'); b.className = `btn${id === audio.prog ? ' active' : ''}`; b.textContent = p.name; b.dataset.p = id;
  b.onclick = () => { audio.prog = id; audio.bpm = p.bpm; document.getElementById('bpm').value = p.bpm; document.getElementById('bpmVal').textContent = p.bpm; document.querySelectorAll('[data-p]').forEach((x) => x.classList.toggle('active', x.dataset.p === id)); };
  progList.append(b);
});

document.getElementById('bpm').oninput = (e) => { audio.bpm = Number(e.target.value); document.getElementById('bpmVal').textContent = e.target.value; };
const powerBtn = document.getElementById('powerBtn');
powerBtn.onclick = async () => { const on = await audio.toggle(); powerBtn.textContent = on ? 'ACTIVE' : 'ENGAGE'; powerBtn.classList.toggle('active', on); };
document.getElementById('thunderBtn').onclick = () => audio.thunder();

const wrap = document.querySelector('.deck-wrap'); const zr = document.getElementById('zenRestore');
const toggleZen = () => { const z = wrap.classList.toggle('zen'); zr.classList.toggle('show', z); };
document.getElementById('zenBtn').onclick = toggleZen; zr.onclick = toggleZen;

const bar = document.getElementById('presetBar');
const pills = document.createElement('div'); pills.className = 'row';
PRESETS.forEach((p, i) => {
  const b = document.createElement('button'); b.className = `btn${i === 0 ? ' active' : ''}`; b.textContent = `${i + 1}. ${p.name}`;
  b.onclick = () => {
    setTheme(p.theme); audio.prog = p.prog; audio.bpm = p.bpm; Object.assign(audio.mix, p.mix);
    channels.forEach(([k]) => { inputs[k].inp.value = p.mix[k]; inputs[k].val.textContent = Math.round(p.mix[k] * 100); });
    visuals.rainLevel = p.mix.rain; audio.apply();
  };
  pills.append(b);
});
const swatches = document.createElement('div'); swatches.className = 'row';
Object.entries(THEMES).forEach(([id, t]) => {
  const s = document.createElement('button'); s.className = 'swatch'; s.dataset.th = id; s.title = t.name;
  s.style.background = `linear-gradient(135deg,${t.accent},${t.accent2})`; s.onclick = () => setTheme(id); swatches.append(s);
});
bar.append(pills, swatches); setTheme('cyan');

const pomo = new Pomodoro(
  () => {
    document.getElementById('timerDisplay').textContent = pomo.fmt();
    document.getElementById('timerStart').textContent = pomo.id ? 'PAUSE' : 'START';
    document.getElementById('streakText').textContent = `Sessions today: ${pomo.sessions}`;
  },
  () => audio.thunder(),
);
document.getElementById('timerStart').onclick = () => pomo.toggle();
document.getElementById('timerReset').onclick = () => pomo.reset();
document.querySelectorAll('[data-mode]').forEach((b) => (b.onclick = () => {
  document.querySelectorAll('[data-mode]').forEach((x) => x.classList.remove('active'));
  b.classList.add('active'); pomo.setMode(Number(b.dataset.mode));
}));

const tickClock = () => { document.getElementById('tyoClock').textContent = 'TYO ' + new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); };
tickClock(); setInterval(tickClock, 15000);

window.addEventListener('keydown', (e) => {
  if (['INPUT','TEXTAREA'].includes(e.target.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); powerBtn.click(); }
  else if (e.key.toLowerCase() === 'l') audio.thunder();
  else if (e.key.toLowerCase() === 'h') toggleZen();
  else if (e.key.toLowerCase() === 't') pomo.toggle();
});
