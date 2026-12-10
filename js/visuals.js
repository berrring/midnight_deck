export class SceneVisuals {
  constructor(canvas, specCanvas, getFft) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.sc = specCanvas; this.sctx = specCanvas.getContext('2d');
    this.getFft = getFft; this.fft = new Uint8Array(64);
    this.peaks = new Float32Array(28); this.flash = 0; this.rainLevel = 0.68;
    this.resize(); window.addEventListener('resize', () => this.resize());
  }
  resize() {
    this.w = this.c.width = window.innerWidth; this.h = this.c.height = window.innerHeight;
    this.drops = Array.from({ length: 160 }, () => ({ x: Math.random() * this.w, y: Math.random() * this.h, l: 14 + Math.random() * 24, v: 460 + Math.random() * 440 }));
    this.bld = []; let x = 0;
    while (x < this.w + 40) { const bw = 42 + Math.random() * 64, bh = this.h * (0.14 + Math.random() * 0.30); this.bld.push({ x, bw, bh }); x += bw - 4; }
  }
  start(getTheme) {
    let last = performance.now();
    const tick = (ts) => {
      const dt = Math.min(0.05, (ts - last) / 1000); last = ts;
      const th = getTheme(); const ctx = this.ctx;
      const g = ctx.createLinearGradient(0, 0, 0, this.h); g.addColorStop(0, th.sky1); g.addColorStop(1, th.sky2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, this.w, this.h);
      if (this.flash > 0.01) { ctx.fillStyle = `rgba(220,240,255,${this.flash * 0.38})`; ctx.fillRect(0, 0, this.w, this.h); this.flash = Math.max(0, this.flash - dt * 2.1); }
      ctx.fillStyle = 'rgba(4,7,15,0.92)';
      this.bld.forEach((b) => ctx.fillRect(b.x, this.h - b.bh, b.bw, b.bh));
      ctx.strokeStyle = this.flash > 0.15 ? 'rgba(235,246,255,0.85)' : th.rain; ctx.lineWidth = 1.15; ctx.beginPath();
      const count = Math.floor(this.drops.length * Math.max(0.1, this.rainLevel));
      for (let i = 0; i < count; i++) {
        const d = this.drops[i]; d.y += d.v * dt; d.x -= d.v * 0.2 * dt;
        if (d.y > this.h + 20) { d.y = -20; d.x = Math.random() * (this.w + 180); }
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * 0.2, d.y + d.l);
      }
      ctx.stroke();
      this.drawSpec(th, ts / 1000);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  drawSpec(th, t) {
    const active = this.getFft(this.fft); const ctx = this.sctx; const w = this.sc.width, h = this.sc.height;
    ctx.clearRect(0, 0, w, h); const n = 28, gap = 4, bw = (w - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const v = active ? this.fft[Math.min(63, i * 2)] / 255 : 0.08 + Math.abs(Math.sin(t * 1.5 + i * 0.35)) * 0.1;
      this.peaks[i] = Math.max(v, this.peaks[i] - 0.012);
      const bh = Math.max(4, v * (h - 14)); const x = i * (bw + gap);
      const gr = ctx.createLinearGradient(0, h - bh, 0, h); gr.addColorStop(0, i > 22 ? '#ff4d6d' : th.accent2); gr.addColorStop(1, th.accent);
      ctx.fillStyle = gr; ctx.fillRect(x, h - bh, bw, bh);
      ctx.fillStyle = '#fff'; ctx.fillRect(x, h - Math.max(6, this.peaks[i] * (h - 14)) - 3, bw, 2);
    }
  }
}
