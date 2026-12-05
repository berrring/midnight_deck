export class SceneVisuals {
  constructor(canvas, specCanvas, getFft) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.sc = specCanvas; this.sctx = specCanvas.getContext('2d');
    this.getFft = getFft; this.fft = new Uint8Array(64);
    this.peaks = new Float32Array(26); this.flash = 0; this.rainLevel = 0.65;
    this.resize(); window.addEventListener('resize', () => this.resize());
  }
  resize() {
    this.w = this.c.width = window.innerWidth; this.h = this.c.height = window.innerHeight;
    this.drops = Array.from({ length: 130 }, () => ({ x: Math.random() * this.w, y: Math.random() * this.h, l: 16 + Math.random() * 28, v: 360 + Math.random() * 340 }));
  }
  start(getTheme) {
    let last = performance.now();
    const tick = (ts) => {
      const dt = Math.min(0.05, (ts - last) / 1000); last = ts;
      const th = getTheme(); const ctx = this.ctx;
      const g = ctx.createLinearGradient(0, 0, 0, this.h); g.addColorStop(0, th.sky1); g.addColorStop(1, th.sky2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, this.w, this.h);
      if (this.flash > 0.01) {
        ctx.fillStyle = `rgba(243,232,214,${this.flash * 0.22})`; ctx.fillRect(0, 0, this.w, this.h);
        this.flash = Math.max(0, this.flash - dt * 1.8);
      }
      // Subtle warm lantern glow
      const glow = ctx.createRadialGradient(this.w * 0.82, this.h * 0.22, 10, this.w * 0.82, this.h * 0.22, this.w * 0.42);
      glow.addColorStop(0, 'rgba(217,138,78,0.16)'); glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, this.w, this.h);

      ctx.strokeStyle = th.rain; ctx.lineWidth = 1; ctx.beginPath();
      const count = Math.floor(this.drops.length * Math.max(0.1, this.rainLevel));
      for (let i = 0; i < count; i++) {
        const d = this.drops[i]; d.y += d.v * dt; d.x -= d.v * 0.14 * dt;
        if (d.y > this.h + 24) { d.y = -24; d.x = Math.random() * (this.w + 140); }
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * 0.14, d.y + d.l);
      }
      ctx.stroke();
      this.drawVU(th, ts / 1000);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  drawVU(th, t) {
    const active = this.getFft(this.fft); const ctx = this.sctx; const w = this.sc.width, h = this.sc.height;
    ctx.clearRect(0, 0, w, h); const n = 26, gap = 4, bw = (w - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const v = active ? this.fft[Math.min(63, i * 2)] / 255 : 0.08 + Math.abs(Math.sin(t * 1.2 + i * 0.35)) * 0.08;
      this.peaks[i] = Math.max(v, this.peaks[i] - 0.01);
      const bh = Math.max(4, v * (h - 12)); const x = i * (bw + gap);
      ctx.fillStyle = i > 20 ? '#C9684B' : th.accent;
      ctx.fillRect(x, h - bh, bw, bh);
      ctx.fillStyle = '#F3ECE1'; ctx.fillRect(x, h - Math.max(6, this.peaks[i] * (h - 12)) - 2, bw, 2);
    }
  }
}
