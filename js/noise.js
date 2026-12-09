export function brownNoise(ctx, sec = 5) {
  const len = Math.floor(ctx.sampleRate * sec);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const out = buf.getChannelData(c); let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.025 * (Math.random() * 2 - 1)) / 1.025; out[i] = last * 3.1; }
  }
  return buf;
}
export function crackleNoise(ctx, sec = 5) {
  const len = Math.floor(ctx.sampleRate * sec);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const out = buf.getChannelData(c);
    for (let i = 0; i < len; i++) {
      const pop = Math.random() < 0.0014 ? (Math.random() * 2 - 1) * 0.8 : 0;
      out[i] = pop + (Math.random() * 2 - 1) * 0.006;
    }
  }
  return buf;
}
export const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
