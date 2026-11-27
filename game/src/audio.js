// Gobble Dash — sound.
// One clear job: every blip, gobble and fanfare is synthesized with the
// Web Audio API, so the game ships no audio files and plays offline.

export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
    this.musicTimer = null;
  }

  // The first user gesture unlocks audio in desktop Chrome.
  unlock() {
    if (!this.context) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.context = new AudioContext();
      } catch (err) {
        this.context = null;
      }
    }
    if (this.context && this.context.state === 'suspended') {
      this.context.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  tone(freq, seconds, type, volume, when = 0, slideTo = null) {
    if (!this.context || this.muted) return;
    const start = this.context.currentTime + when;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(slideTo, start + seconds);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
    osc.connect(gain);
    gain.connect(this.context.destination);
    osc.start(start);
    osc.stop(start + seconds + 0.02);
  }

  noise(seconds, volume, when = 0) {
    if (!this.context || this.muted) return;
    const start = this.context.currentTime + when;
    const length = Math.max(1, Math.floor(this.context.sampleRate * seconds));
    const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    const gain = this.context.createGain();
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
    source.connect(gain);
    gain.connect(this.context.destination);
    source.start(start);
  }

  playJump() {
    this.tone(320, 0.16, 'sine', 0.22, 0, 640);
  }

  playDoubleJump() {
    this.tone(420, 0.14, 'sine', 0.2, 0, 880);
  }

  playGobble() {
    this.tone(180, 0.09, 'square', 0.14, 0, 120);
    this.tone(150, 0.09, 'square', 0.14, 0.1, 100);
    this.tone(190, 0.12, 'square', 0.14, 0.2, 110);
  }

  playCorn() {
    this.tone(880, 0.09, 'sine', 0.2);
    this.tone(1318, 0.14, 'sine', 0.18, 0.07);
  }

  playGoldenCorn() {
    this.tone(784, 0.1, 'triangle', 0.22);
    this.tone(988, 0.1, 'triangle', 0.22, 0.08);
    this.tone(1175, 0.18, 'triangle', 0.22, 0.16);
  }

  playHit() {
    this.noise(0.22, 0.35);
    this.tone(140, 0.25, 'sawtooth', 0.2, 0, 60);
  }

  playCaught() {
    this.tone(392, 0.22, 'sawtooth', 0.2, 0, 370);
    this.tone(311, 0.22, 'sawtooth', 0.2, 0.22, 294);
    this.tone(233, 0.5, 'sawtooth', 0.22, 0.44, 110);
  }

  playEscaped() {
    const notes = [523, 659, 784, 1047, 784, 1047];
    notes.forEach((freq, i) => this.tone(freq, 0.22, 'triangle', 0.22, i * 0.13));
  }

  playStage() {
    this.tone(523, 0.12, 'triangle', 0.18);
    this.tone(659, 0.12, 'triangle', 0.18, 0.1);
    this.tone(784, 0.2, 'triangle', 0.18, 0.2);
  }
}
