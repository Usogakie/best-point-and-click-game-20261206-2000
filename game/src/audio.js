// audio.js — every sound is synthesized with WebAudio: no audio files, no
// network. A click, a pickup chime, a gull's cry, the lamp catching, dawn.

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  tone(freq, start, dur, type, gain) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + start);
    amp.gain.setValueAtTime(0.0001, this.ctx.currentTime + start);
    amp.gain.exponentialRampToValueAtTime(gain, this.ctx.currentTime + start + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + start + dur);
    osc.connect(amp);
    amp.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + start);
    osc.stop(this.ctx.currentTime + start + dur + 0.05);
  }

  play(name) {
    if (this.muted) return;
    if (!this.ensure()) return;
    if (name === 'click') {
      this.tone(620, 0, 0.09, 'sine', 0.12);
    } else if (name === 'pickup') {
      this.tone(880, 0, 0.14, 'sine', 0.14);
      this.tone(1318, 0.1, 0.22, 'sine', 0.14);
    } else if (name === 'locked') {
      this.tone(140, 0, 0.18, 'square', 0.06);
      this.tone(110, 0.12, 0.2, 'square', 0.05);
    } else if (name === 'gull') {
      this.tone(1250, 0, 0.12, 'sawtooth', 0.05);
      this.tone(950, 0.12, 0.14, 'sawtooth', 0.05);
      this.tone(1250, 0.3, 0.12, 'sawtooth', 0.04);
    } else if (name === 'lamp') {
      this.tone(523, 0, 0.5, 'sine', 0.1);
      this.tone(659, 0.08, 0.5, 'sine', 0.1);
      this.tone(784, 0.16, 0.6, 'sine', 0.1);
    } else if (name === 'dawn') {
      const notes = [523, 659, 784, 1046, 1318];
      notes.forEach((f, i) => this.tone(f, i * 0.14, 0.7, 'triangle', 0.12));
    }
  }
}
