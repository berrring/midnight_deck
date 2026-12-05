export const THEMES = {
  espresso: { name: 'Kyoto Espresso', accent: '#D98A4E', accent2: '#88A985', sky1: '#17120F', sky2: '#2B211A', rain: 'rgba(232,213,187,0.28)' },
  matcha: { name: 'Matcha Rain', accent: '#88A985', accent2: '#D98A4E', sky1: '#111612', sky2: '#222E24', rain: 'rgba(205,224,200,0.28)' },
  plum: { name: 'Ume Dusk', accent: '#C67B7B', accent2: '#DFB68C', sky1: '#181113', sky2: '#2E2024', rain: 'rgba(232,208,210,0.26)' },
  slate: { name: 'Kamakura Mist', accent: '#8CA6B8', accent2: '#C8A57E', sky1: '#121518', sky2: '#242A31', rain: 'rgba(206,220,232,0.26)' },
};

export const PROGRESSIONS = {
  shibuya: { name: 'Evening Tea', bpm: 74, chords: [['Fmaj9',[53,57,60,64,67]],['Em7',[52,55,59,62,67]],['Dm9',[50,53,57,60,64]],['Cmaj9',[48,52,55,59,62]]] },
  hakone: { name: 'Cedar Rain', bpm: 66, chords: [['Am9',[45,52,55,59,60]],['Fmaj7',[41,48,52,55,57]],['G6',[43,50,52,55,59]],['Em9',[40,47,50,55,59]]] },
  wangan: { name: 'Warm Vinyl', bpm: 84, chords: [['Cm9',[48,51,55,58,62]],['Abmaj7',[44,51,55,58,60]],['Fm9',[41,48,51,55,56]],['G7alt',[43,47,53,56,62]]] },
  quiet: { name: 'Quiet Library', bpm: 62, chords: [['Dbmaj9',[49,53,56,60,63]],['Bbm9',[46,53,56,60,61]],['Gbmaj7',[42,49,53,56,58]],['Ab13',[44,48,54,56,61]]] },
};

export const PRESETS = [
  { id: 'kyoto', name: 'Kyoto Café', theme: 'espresso', prog: 'shibuya', bpm: 74, mix: { master: 0.72, rain: 0.65, thunder: 0.22, vinyl: 0.34, chords: 0.56 } },
  { id: 'matcha', name: 'Garden Storm', theme: 'matcha', prog: 'hakone', bpm: 66, mix: { master: 0.78, rain: 0.88, thunder: 0.58, vinyl: 0.24, chords: 0.44 } },
  { id: 'ume', name: 'Lantern Dusk', theme: 'plum', prog: 'wangan', bpm: 84, mix: { master: 0.75, rain: 0.46, thunder: 0.16, vinyl: 0.30, chords: 0.68 } },
  { id: 'study', name: 'Deep Reading', theme: 'slate', prog: 'quiet', bpm: 62, mix: { master: 0.66, rain: 0.50, thunder: 0.08, vinyl: 0.42, chords: 0.38 } },
];
