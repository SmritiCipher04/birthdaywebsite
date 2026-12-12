// Pure Web Audio API sound & music-box engine — zero external audio dependencies, never 404s.

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null
  private isPlaying = false
  private loopTimer: number | null = null
  private noteIndex = 0
  private listeners: Set<(playing: boolean) => void> = new Set()

  // Gentle music-box "Happy Birthday" melody in F major (warm, sweet, dreamy)
  private readonly melody: Array<{ freq: number; beats: number }> = [
    // Happy birthday to you
    { freq: 261.63, beats: 0.75 }, // C4
    { freq: 261.63, beats: 0.25 }, // C4
    { freq: 293.66, beats: 1.0 },  // D4
    { freq: 261.63, beats: 1.0 },  // C4
    { freq: 349.23, beats: 1.0 },  // F4
    { freq: 329.63, beats: 2.0 },  // E4
    // Happy birthday to you
    { freq: 261.63, beats: 0.75 }, // C4
    { freq: 261.63, beats: 0.25 }, // C4
    { freq: 293.66, beats: 1.0 },  // D4
    { freq: 261.63, beats: 1.0 },  // C4
    { freq: 392.0, beats: 1.0 },   // G4
    { freq: 349.23, beats: 2.0 },  // F4
    // Happy birthday dear Jay
    { freq: 261.63, beats: 0.75 }, // C4
    { freq: 261.63, beats: 0.25 }, // C4
    { freq: 523.25, beats: 1.0 },  // C5
    { freq: 440.0, beats: 1.0 },   // A4
    { freq: 349.23, beats: 1.0 },  // F4
    { freq: 329.63, beats: 1.0 },  // E4
    { freq: 293.66, beats: 1.75 }, // D4
    // Happy birthday to you
    { freq: 466.16, beats: 0.75 }, // Bb4
    { freq: 466.16, beats: 0.25 }, // Bb4
    { freq: 440.0, beats: 1.0 },   // A4
    { freq: 349.23, beats: 1.0 },  // F4
    { freq: 392.0, beats: 1.0 },   // G4
    { freq: 349.23, beats: 2.5 },  // F4
  ]

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public subscribe(listener: (playing: boolean) => void) {
    this.listeners.add(listener)
    listener(this.isPlaying)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying))
  }

  public getPlaying() {
    return this.isPlaying
  }

  private playMusicBoxNote(freq: number, durationSec: number, volume = 0.065) {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime

    // Celesta/music-box bell tone: fundamental + soft 2x harmonic
    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const gain = ctx.createGain()

    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(freq, now)

    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(freq * 2, now)

    const harmonicGain = ctx.createGain()
    harmonicGain.gain.setValueAtTime(0.18, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(volume, now + 0.018)
    gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(durationSec, 0.55))

    osc1.connect(gain)
    osc2.connect(harmonicGain)
    harmonicGain.connect(gain)
    gain.connect(ctx.destination)

    osc1.start(now)
    osc2.start(now)
    osc1.stop(now + Math.max(durationSec, 0.6))
    osc2.stop(now + Math.max(durationSec, 0.6))
  }

  private scheduleNextNote() {
    if (!this.isPlaying) return
    const item = this.melody[this.noteIndex % this.melody.length]
    const beatMs = 460
    const durationMs = item.beats * beatMs

    this.playMusicBoxNote(item.freq, durationMs / 1000, 0.055)
    // Add gentle harmony bass note on downbeats
    if (this.noteIndex % 4 === 0) {
      this.playMusicBoxNote(item.freq / 2, (durationMs * 1.6) / 1000, 0.025)
    }

    this.noteIndex = (this.noteIndex + 1) % this.melody.length
    this.loopTimer = window.setTimeout(() => this.scheduleNextNote(), durationMs)
  }

  public startMusic() {
    if (this.isPlaying) return
    const ctx = this.getContext()
    if (!ctx) return
    this.isPlaying = true
    this.notify()
    this.scheduleNextNote()
  }

  public pauseMusic() {
    this.isPlaying = false
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer)
      this.loopTimer = null
    }
    this.notify()
  }

  public toggleMusic() {
    if (this.isPlaying) {
      this.pauseMusic()
    } else {
      this.startMusic()
    }
    return this.isPlaying
  }

  // Subtle reactive sound effects
  public playPop(pitch = 620) {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(pitch, now)
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.45, now + 0.08)
    gain.gain.setValueAtTime(0.05, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.11)
  }

  public playSparkle() {
    const notes = [659.25, 783.99, 987.77, 1318.51]
    notes.forEach((f, idx) => {
      window.setTimeout(() => this.playMusicBoxNote(f, 0.45, 0.045), idx * 55)
    })
  }

  public playPageTurn() {
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(380, now)
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.09)
    gain.gain.setValueAtTime(0.03, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.12)
  }

  public playCandleBlow() {
    const ctx = this.getContext()
    if (!ctx) return
    // Gentle soft whoosh using filtered white noise + celebratory chime
    const bufferSize = ctx.sampleRate * 0.45
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(600, ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.4)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.08, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    noise.start()

    window.setTimeout(() => this.playSparkle(), 260)
  }

  public playEnvelopeOpen() {
    const notes = [523.25, 659.25, 783.99]
    notes.forEach((f, idx) => {
      window.setTimeout(() => this.playMusicBoxNote(f, 0.55, 0.05), idx * 90)
    })
  }

  public playGiftReveal() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51]
    chord.forEach((f, idx) => {
      window.setTimeout(() => this.playMusicBoxNote(f, 0.9, 0.055), idx * 75)
    })
  }
}

export const birthdayAudio = new BirthdayAudioEngine()
