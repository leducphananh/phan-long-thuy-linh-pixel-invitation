import { weddingConfig } from '../config/weddingConfig';

/**
 * Lightweight 16-bit cozy audio engine.
 * - Never autoplays; only starts on explicit user action when enabled.
 * - Supports custom audio asset URLs via weddingConfig.audio, falling back cleanly
 *   to warm Web Audio API chiptune / music-box synthesis.
 */
class PixelSoundEngine {
  private ctx: AudioContext | null = null;
  private musicEnabled = false;
  private sfxEnabled = true;
  private bgmAudio: HTMLAudioElement | null = null;
  private bgmTimer: number | null = null;
  private melodyStep = 0;

  // Romantic Stardew-inspired gentle music-box progression in F major (Hz)
  private readonly melodyNotes: Array<{ lead: number | null; bass: number | null }> = [
    { lead: 523.25, bass: 174.61 }, // C5 / F3
    { lead: 659.25, bass: null },   // E5
    { lead: 698.46, bass: 261.63 }, // F5 / C4
    { lead: 880.0, bass: null },    // A5
    { lead: 783.99, bass: 220.0 },  // G5 / A3
    { lead: 698.46, bass: null },   // F5
    { lead: 659.25, bass: 261.63 }, // E5 / C4
    { lead: 587.33, bass: null },   // D5
    { lead: 523.25, bass: 233.08 }, // C5 / Bb3
    { lead: 587.33, bass: null },   // D5
    { lead: 659.25, bass: 293.66 }, // E5 / D4
    { lead: 698.46, bass: null },   // F5
    { lead: 659.25, bass: 196.0 },  // E5 / G3
    { lead: 587.33, bass: null },   // D5
    { lead: 523.25, bass: 261.63 }, // C5 / C4
    { lead: null, bass: null },
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public startMusic(): void {
    if (!this.musicEnabled) return;

    // If a custom BGM URL is provided in weddingConfig, prefer it
    if (weddingConfig.audio.bgmUrl) {
      if (!this.bgmAudio) {
        this.bgmAudio = new Audio(weddingConfig.audio.bgmUrl);
        this.bgmAudio.loop = true;
        this.bgmAudio.volume = 0.35;
      }
      this.bgmAudio.play().catch(() => {
        // Fallback to synth if audio URL cannot play
        this.startSynthLoop();
      });
      return;
    }

    this.startSynthLoop();
  }

  private startSynthLoop(): void {
    if (this.bgmTimer !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const tick = () => {
      if (!this.musicEnabled) {
        this.stopMusic();
        return;
      }
      const step = this.melodyNotes[this.melodyStep % this.melodyNotes.length];
      this.melodyStep += 1;

      if (step.lead) {
        this.playTone(step.lead, 0.38, 'triangle', 0.045);
      }
      if (step.bass) {
        this.playTone(step.bass, 0.55, 'sine', 0.035);
      }
    };

    tick();
    this.bgmTimer = window.setInterval(tick, 460);
  }

  public stopMusic(): void {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
    }
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    volume = 0.08,
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playUrlOrSynth(url: string, synthFn: () => void): void {
    if (!this.sfxEnabled) return;
    if (url) {
      const audio = new Audio(url);
      audio.volume = 0.45;
      audio.play().catch(synthFn);
      return;
    }
    synthFn();
  }

  public playClick(): void {
    this.playUrlOrSynth(weddingConfig.audio.sfx.clickUrl, () => {
      this.playTone(587.33, 0.06, 'square', 0.04);
      this.playTone(880, 0.07, 'triangle', 0.04, 0.035);
    });
  }

  public playBlip(): void {
    if (!this.sfxEnabled) return;
    this.playTone(460 + Math.random() * 60, 0.035, 'triangle', 0.022);
  }

  public playHeart(): void {
    this.playUrlOrSynth(weddingConfig.audio.sfx.heartUrl, () => {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.playTone(n, 0.16, 'triangle', 0.075, i * 0.065);
      });
    });
  }

  public playSparkle(): void {
    if (!this.sfxEnabled) return;
    const notes = [659.25, 880, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, 0.22, 'sine', 0.06, i * 0.07);
    });
  }

  public playLevelComplete(): void {
    this.playUrlOrSynth(weddingConfig.audio.sfx.levelCompleteUrl, () => {
      const fanfare = [
        { f: 523.25, d: 0.14, t: 0 },
        { f: 659.25, d: 0.14, t: 0.11 },
        { f: 783.99, d: 0.14, t: 0.22 },
        { f: 1046.5, d: 0.42, t: 0.34 },
      ];
      fanfare.forEach((n) => this.playTone(n.f, n.d, 'triangle', 0.08, n.t));
    });
  }

  public playCelebration(): void {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, 'triangle', 0.07, i * 0.085);
    });
  }

  public playTransition(): void {
    if (!this.sfxEnabled) return;
    const notes = [392.0, 523.25, 659.25, 783.99];
    notes.forEach((n, i) => {
      this.playTone(n, 0.16, 'sine', 0.045, i * 0.055);
    });
  }
}

export const soundEngine = new PixelSoundEngine();
