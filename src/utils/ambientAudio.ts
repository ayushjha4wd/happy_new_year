/**
 * Gentle, user-initiated ambient Web Audio soundscape.
 * Plays warm Lydian pad swells and delicate glassy droplets with zero autoplay.
 */
export class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private chordTimer: number | null = null;
  private chimeTimer: number | null = null;
  private chordIndex = 0;
  private playing = false;
  private volume = 0.45;

  // Fmaj7(#11) -> Em7 -> Dm9 -> Cmaj7 ambient voicings
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0],
    [164.81, 196.0, 246.94, 293.66, 392.0],
    [146.83, 220.0, 261.63, 329.63, 349.23],
    [130.81, 196.0, 246.94, 293.66, 329.63],
  ];

  private readonly chimes: number[] = [
    523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5,
  ];

  private ensureContext(): boolean {
    if (this.ctx) return true;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
    return true;
  }

  private playPadChord(): void {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime;
    const notes = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const noteGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(idx === 0 ? 380 : 920, now);

      const peak = idx === 0 ? 0.08 : 0.042;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + 2.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.2);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now + idx * 0.14);
      osc.stop(now + 7.5);
    });
  }

  private playChime(): void {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime;
    const freq = this.chimes[Math.floor(Math.random() * this.chimes.length)];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.032, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 3.0);
  }

  public start(volume = this.volume): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.playing) {
      this.setVolume(this.volume);
      return;
    }

    this.playing = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(
      Math.max(0.001, this.volume),
      now + 1.2
    );

    this.playPadChord();
    this.chordTimer = window.setInterval(() => this.playPadChord(), 6200);
    this.chimeTimer = window.setInterval(() => {
      if (Math.random() < 0.72) this.playChime();
    }, 2600);
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.ctx && this.masterGain && this.playing) {
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.0001, this.volume),
        this.ctx.currentTime,
        0.15
      );
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public destroy(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
