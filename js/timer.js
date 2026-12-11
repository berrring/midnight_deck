export class Pomodoro {
  constructor(onTick, onDone) {
    this.total = 1500; this.rem = 1500; this.id = null; this.onTick = onTick; this.onDone = onDone;
    this.sessions = Number(localStorage.getItem('md.sessions') || 0);
  }
  fmt() { return `${String(Math.floor(this.rem / 60)).padStart(2, '0')}:${String(this.rem % 60).padStart(2, '0')}`; }
  setMode(sec) { this.pause(); this.total = sec; this.rem = sec; this.onTick(); }
  reset() { this.pause(); this.rem = this.total; this.onTick(); }
  pause() { clearInterval(this.id); this.id = null; this.onTick(); }
  toggle() {
    if (this.id) return this.pause();
    this.id = setInterval(() => {
      this.rem--; if (this.rem <= 0) {
        this.pause(); if (this.total === 1500) { this.sessions++; localStorage.setItem('md.sessions', String(this.sessions)); }
        this.rem = this.total; this.onDone();
      }
      this.onTick();
    }, 1000);
    this.onTick();
  }
}
