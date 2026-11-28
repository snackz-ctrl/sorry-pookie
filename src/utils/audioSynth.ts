/**
 * Pure Web Audio API romantic melody generator & sound effects.
 * Synthesizes a warm, music-box / acoustic harp melody in E major / C# minor.
 * Does not require external audio files or network requests.
 */

class RomanticAudioController {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private noteIndex = 0;

  // Romantic music box melody (Frequencies in Hz: E4, G#4, B4, C#5, D#5, E5, etc.)
  private melodyNotes = [
    { freq: 329.63, duration: 0.6 }, // E4
    { freq: 415.30, duration: 0.5 }, // G#4
    { freq: 493.88, duration: 0.7 }, // B4
    { freq: 659.25, duration: 0.8 }, // E5
    { freq: 554.37, duration: 0.6 }, // C#5
    { freq: 493.88, duration: 0.6 }, // B4
    { freq: 415.30, duration: 0.8 }, // G#4
    { freq: 369.99, duration: 0.6 }, // F#4
    { freq: 329.63, duration: 0.8 }, // E4
    { freq: 440.00, duration: 0.5 }, // A4
    { freq: 554.37, duration: 0.7 }, // C#5
    { freq: 659.25, duration: 0.9 }, // E5
    { freq: 622.25, duration: 0.6 }, // D#5
    { freq: 493.88, duration: 0.7 }, // B4
    { freq: 415.30, duration: 0.8 }, // G#4
    { freq: 329.63, duration: 1.2 }, // E4
  ];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public start() {
    try {
      this.initContext();
      if (!this.ctx) return;
      this.isPlaying = true;
      this.scheduleNextNote();
    } catch {
      // Audio autoplay policy fallback
      this.isPlaying = false;
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private scheduleNextNote() {
    if (!this.isPlaying || !this.ctx) return;

    const note = this.melodyNotes[this.noteIndex % this.melodyNotes.length];
    this.playHarpTone(note.freq, note.duration);

    this.noteIndex = (this.noteIndex + 1) % this.melodyNotes.length;
    const interval = (note.duration + 0.25) * 1000;
    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, interval);
  }

  private playHarpTone(freq: number, duration: number) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Warm music-box / acoustic bell timbre using sine with slight harmonics
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Soft attack, gentle exponential decay
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playChime(pitchMultiplier = 1) {
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Soft fairy sparkle chime chords
      const freqs = [523.25, 659.25, 783.99, 1046.50].map((f) => f * pitchMultiplier);

      freqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.6);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.65);
      });
    } catch {
      // Audio not permitted or interrupted
    }
  }
}

export const romanticAudio = new RomanticAudioController();
