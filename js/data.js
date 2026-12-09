export const THEMES = {
  cyan: { name: 'Midnight Cyan', accent: '#38e0ff', accent2: '#ff4fa3', sky1: '#03060f', sky2: '#0d1b36', rain: 'rgba(170,226,255,0.42)' },
  amber: { name: 'Touge Amber', accent: '#ff9d3b', accent2: '#ff4d4d', sky1: '#0b0605', sky2: '#26140d', rain: 'rgba(255,220,180,0.36)' },
  sakura: { name: 'Sakura Neon', accent: '#ff70c7', accent2: '#6cf0ff', sky1: '#090411', sky2: '#24113a', rain: 'rgba(255,208,236,0.38)' },
  matrix: { name: 'Matrix Rain', accent: '#32ff9f', accent2: '#23b5d3', sky1: '#020806', sky2: '#082018', rain: 'rgba(150,255,210,0.40)' },
};

export const PROGRESSIONS = {
  shibuya: { name: 'Shibuya Night', bpm: 74, chords: [['Fmaj9',[53,57,60,64,67]],['Em7',[52,55,59,62,67]],['Dm9',[50,53,57,60,64]],['Cmaj9',[48,52,55,59,62]]] },
  hakone: { name: 'Hakone Fog', bpm: 66, chords: [['Am9',[45,52,55,59,60]],['Fmaj7',[41,48,52,55,57]],['G6',[43,50,52,55,59]],['Em9',[40,47,50,55,59]]] },
  wangan: { name: 'Wangan Drift', bpm: 86, chords: [['Cm9',[48,51,55,58,62]],['Abmaj7',[44,51,55,58,60]],['Fm9',[41,48,51,55,56]],['G7alt',[43,47,53,56,62]]] },
  quiet: { name: 'Quiet Rain', bpm: 62, chords: [['Dbmaj9',[49,53,56,60,63]],['Bbm9',[46,53,56,60,61]],['Gbmaj7',[42,49,53,56,58]],['Ab13',[44,48,54,56,61]]] },
};

export const PRESETS = [
  { id: 'tokyo', name: 'Tokyo Midnight', theme: 'cyan', prog: 'shibuya', bpm: 74, mix: { master: 0.72, rain: 0.68, thunder: 0.25, vinyl: 0.30, chords: 0.56 } },
  { id: 'hakone', name: 'Hakone Storm', theme: 'amber', prog: 'hakone', bpm: 66, mix: { master: 0.78, rain: 0.90, thunder: 0.65, vinyl: 0.22, chords: 0.42 } },
  { id: 'drift', name: 'Shibuya Drift', theme: 'sakura', prog: 'wangan', bpm: 86, mix: { master: 0.76, rain: 0.48, thunder: 0.16, vinyl: 0.26, chords: 0.72 } },
  { id: 'study', name: 'Quiet Study', theme: 'matrix', prog: 'quiet', bpm: 62, mix: { master: 0.65, rain: 0.52, thunder: 0.10, vinyl: 0.40, chords: 0.38 } },
];
