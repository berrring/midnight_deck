import { brownNoise, crackleNoise, midiHz } from './noise.js';
import { PROGRESSIONS } from './data.js';

export class DeckAudio {
  constructor(onChord, onFlash) {
    this.onChord = onChord; this.onFlash = onFlash;
    this.playing = false; this.prog = 'shibuya'; this.bpm = 74; this.step = 0;
    this.mix = { master: 0.72, rain: 0.68, thunder: 0.25, vinyl: 0.30, chords: 0.56 };
    this.ctx = null; this.timer = null; this.thTimer = null;
  }
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.0001;
    this.analyser = this.ctx.createAnalyser(); this.analyser.fftSize = 128;
    this.master.connect(this.analyser); this.analyser.connect(this.ctx.destination);
    this.rainG = this.ctx.createGain(); this.vinylG = this.ctx.createGain(); this.chordG = this.ctx.createGain();
    this.rainBuf = brownNoise(this.ctx, 5);
    const rainSrc = this.ctx.createBufferSource(); rainSrc.buffer = this.rainBuf; rainSrc.loop = true;
    const rainF = this.ctx.createBiquadFilter(); rainF.type = 'bandpass'; rainF.frequency.value = 950; rainF.Q.value = 0.4;
    rainSrc.connect(rainF).connect(this.rainG).connect(this.master); rainSrc.start();
    const vSrc = this.ctx.createBufferSource(); vSrc.buffer = crackleNoise(this.ctx, 5); vSrc.loop = true;
    const vF = this.ctx.createBiquadFilter(); vF.type = 'highpass'; vF.frequency.value = 1100;
    vSrc.connect(vF).connect(this.vinylG).connect(this.master); vSrc.start();
    this.chordG.connect(this.master);
    this.apply();
  }
  async toggle() {
    this.init();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.playing = !this.playing;
    if (this.playing) { this.apply(); this.loopChord(); this.scheduleThunder(); }
    else {
      this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.1);
      clearTimeout(this.timer); clearTimeout(this.thTimer);
    }
    return this.playing;
  }
  apply() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.playing ? Math.max(0.0001, this.mix.master) : 0.0001, t, 0.08);
    this.rainG.gain.setTargetAtTime(this.mix.rain * 0.7, t, 0.08);
    this.vinylG.gain.setTargetAtTime(this.mix.vinyl * 0.5, t, 0.08);
    this.chordG.gain.setTargetAtTime(this.mix.chords * 0.42, t, 0.08);
  }
  loopChord() {
    if (!this.playing) return;
    const p = PROGRESSIONS[this.prog]; const [label, notes] = p.chords[this.step % p.chords.length];
    this.step++; this.onChord(label);
    const bar = (60 / this.bpm) * 4; const now = this.ctx.currentTime;
    notes.forEach((m, i) => {
      const o = this.ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = midiHz(m);
      o.detune.value = (i % 2 ? 1 : -1) * 4;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.09, now + 0.08 + i * 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + bar + 0.3);
      o.connect(f).connect(g).connect(this.chordG); o.start(now + i * 0.02); o.stop(now + bar + 0.35);
    });
    this.timer = setTimeout(() => this.loopChord(), bar * 1000);
  }
  thunder() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const s = this.ctx.createBufferSource(); s.buffer = this.rainBuf; s.playbackRate.value = 0.42;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 180;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(Math.max(0.12, this.mix.thunder), now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
    s.connect(f).connect(g).connect(this.master); s.start(now); s.stop(now + 4.5);
    this.onFlash(0.85);
  }
  scheduleThunder() {
    if (!this.playing) return;
    this.thTimer = setTimeout(() => { if (this.playing && this.mix.thunder > 0.08) this.thunder(); this.scheduleThunder(); }, 9000 + Math.random() * 11000);
  }
  fft(arr) { if (!this.analyser || !this.playing) { arr.fill(0); return false; } this.analyser.getByteFrequencyData(arr); return true; }
}
