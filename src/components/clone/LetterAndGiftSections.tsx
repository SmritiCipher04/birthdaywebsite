import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  PenLine,
  Check,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Video,
  Maximize2,
  Music,
  Download,
} from 'lucide-react'
import { useMedia } from '@/context/MediaContext'
import { birthdayAudio } from '@/utils/sound'
import { fireGrandCelebration, fireSkyConfetti } from '@/utils/confetti'

const DEFAULT_LETTER = `💌 Dear Jay....... 🩵🎀
Wishing you a very Happy Birthday on 13th December! 🎂✨
May every step of your journey be filled with good health, peace, genuine laughter, and endless happiness. May your heart always stay bright and your dreams turn into reality.
Thank you for bringing so much warmth and joy into every moment. Keep shining, keep smiling, and never forget how cherished and appreciated you are.
Happy Birthday, Jay! 🌟🩵`

const LETTER_STORAGE_KEY = 'jay-birthday-letter-text'

interface BalloonItem {
  id: number
  emoji: string
  left: number
  duration: number
}

export function LetterBoundSection({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [letterText, setLetterText] = useState(() => localStorage.getItem(LETTER_STORAGE_KEY) || DEFAULT_LETTER)
  const [streamedText, setStreamedText] = useState('')
  const [doneStreaming, setDoneStreaming] = useState(false)
  const [balloons, setBalloons] = useState<BalloonItem[]>([])

  useEffect(() => {
    localStorage.setItem(LETTER_STORAGE_KEY, letterText)
  }, [letterText])

  const openEnvelope = () => {
    if (opened) return
    setOpened(true)
    birthdayAudio.playEnvelopeOpen()

    const emojis = ['🎈', '🩵', '☁️', '✨', '🌸']
    const spawned: BalloonItem[] = Array.from({ length: 18 }, (_, i) => ({
      id: Date.now() + i,
      emoji: emojis[i % emojis.length],
      left: 5 + Math.random() * 88,
      duration: 5 + Math.random() * 3,
    }))
    setBalloons(spawned)
  }

  useEffect(() => {
    if (!opened || isEditing) return
    setStreamedText('')
    setDoneStreaming(false)
    const words = letterText.split(' ')
    let idx = 0

    const timer = window.setInterval(() => {
      if (idx < words.length) {
        const nextWord = words[idx]
        setStreamedText((prev) => (prev ? `${prev} ${nextWord}` : nextWord))
        idx++
      } else {
        window.clearInterval(timer)
        setDoneStreaming(true)
        birthdayAudio.playSparkle()
        fireSkyConfetti(0.6)
      }
    }, 75)

    return () => window.clearInterval(timer)
  }, [opened, isEditing, letterText])

  return (
    <section className="w-full max-w-[700px] mx-auto px-3 py-8">
      {balloons.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden" aria-hidden="true">
          {balloons.map((b, i) => (
            <div
              key={b.id}
              style={{
                left: `${b.left}vw`,
                animationDuration: `${b.duration}s`,
                animationDelay: `${i * 0.25}s`,
              }}
              className="absolute -bottom-24 text-4xl animate-rise-balloon"
            >
              {b.emoji}
            </div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-box p-6 sm:p-11 text-center space-y-5"
      >
        <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-sky-900">
          A Letter Bound In Time
        </h2>

        {!opened ? (
          <div className="py-4 space-y-4">
            <motion.button
              type="button"
              onClick={openEnvelope}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              whileHover={{ scale: 1.12 }}
              className="text-7xl sm:text-8xl inline-block drop-shadow-lg cursor-pointer"
              aria-label="Open sealed letter"
            >
              💌
            </motion.button>
            <p className="text-sky-700 text-sm">A sealed message has arrived for you, Jay...</p>
            <button
              type="button"
              onClick={openEnvelope}
              className="btn-sky-shimmer px-7 py-3 text-sm cursor-pointer"
            >
              Open Letter 💌
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsEditing((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-sky-700 border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer"
              >
                {isEditing ? <Check className="h-3.5 w-3.5" /> : <PenLine className="h-3.5 w-3.5" />}
                {isEditing ? 'Save & Replay' : 'Customize Letter'}
              </button>
            </div>

            {isEditing ? (
              <textarea
                value={letterText}
                onChange={(e) => setLetterText(e.target.value)}
                rows={8}
                className="w-full rounded-2xl border-2 border-sky-200 bg-white p-4 text-sm text-sky-900 focus:outline-none focus:border-sky-400 leading-relaxed"
              />
            ) : (
              <div className="parchment-sheet font-parchment p-6 sm:p-9 text-left text-base sm:text-lg leading-loose min-h-[240px] whitespace-pre-line">
                {streamedText}
                {!doneStreaming && (
                  <span className="inline-block w-0.5 h-5 bg-sky-500 animate-pulse ml-1 align-middle" />
                )}
              </div>
            )}

            {(doneStreaming || isEditing) && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                type="button"
                onClick={() => {
                  birthdayAudio.playPageTurn()
                  onNext()
                }}
                className="btn-sky-shimmer px-8 py-3.5 text-sm sm:text-base cursor-pointer mt-2"
              >
                One More Surprise 🎁 ➜
              </motion.button>
            )}
          </div>
        )}
      </motion.div>
    </section>
  )
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

export function BonusGiftSection({ onNext }: { onNext: () => void }) {
  const { audios, surpriseVideos } = useMedia()
  const [revealed, setRevealed] = useState(false)

  // Voice / Music Audio Player state
  const audioRef = useRef<HTMLAudioElement>(null)
  const [activeAudioIdx, setActiveAudioIdx] = useState(0)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioMuted, setAudioMuted] = useState(false)
  const [audioTime, setAudioTime] = useState(0)
  const [audioDuration, setAudioDuration] = useState(0)

  // Surprise Video Player state
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoMuted, setVideoMuted] = useState(false)
  const [videoProgress, setVideoProgress] = useState(0)

  const currentAudio = audios[activeAudioIdx] ?? audios[0]
  const currentVideo = surpriseVideos[0]

  const handleOpenGift = () => {
    if (revealed) return
    setRevealed(true)
    birthdayAudio.playGiftReveal()
    fireGrandCelebration()
  }

  const toggleAudioPlay = () => {
    const el = audioRef.current
    if (!el || !currentAudio) return
    if (el.paused) {
      birthdayAudio.pauseMusic()
      void el.play()
      setAudioPlaying(true)
    } else {
      el.pause()
      setAudioPlaying(false)
    }
  }

  const toggleVideoPlay = () => {
    const el = videoRef.current
    if (!el || !currentVideo) return
    if (el.paused) {
      birthdayAudio.pauseMusic()
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause()
        setAudioPlaying(false)
      }
      void el.play()
      setVideoPlaying(true)
    } else {
      el.pause()
      setVideoPlaying(false)
    }
  }

  return (
    <section className="w-full max-w-[740px] mx-auto px-3 py-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-box p-6 sm:p-10 text-center space-y-6"
      >
        <span className="date-badge">EXCLUSIVE SURPRISE BOX</span>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-sky-900">
          🎁 A Special Voice &amp; Video Surprise 🎁
        </h2>

        {!revealed ? (
          <div className="py-6 space-y-4">
            <motion.button
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.15, rotate: 4 }}
              whileTap={{ scale: 0.9 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="text-8xl inline-block drop-shadow-xl cursor-pointer select-none"
              aria-label="Open bonus birthday gift"
            >
              🎁
            </motion.button>
            <p className="text-sky-700 text-sm font-semibold">
              Tap the gift box to unwrap your voice message &amp; surprise video, Jay! ✨
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="space-y-6 text-left"
          >
            {/* 1. CLEAN INTERACTIVE VOICE & MUSIC PLAYER */}
            {currentAudio && (
              <div className="rounded-3xl bg-gradient-to-br from-white via-sky-50 to-cyan-50 border-2 border-sky-300 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-11 h-11 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 text-white flex items-center justify-center shadow-md ${
                        audioPlaying ? 'animate-disk' : ''
                      }`}
                    >
                      <Music className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-500">
                        Voice &amp; Music Player 🎙️
                      </p>
                      <h3 className="font-cinzel text-base sm:text-lg font-bold text-sky-900 truncate max-w-[230px] sm:max-w-xs">
                        {currentAudio.title || 'My Voice Message 🩵'}
                      </h3>
                    </div>
                  </div>

                  {/* Animated Equalizer Bars */}
                  <div className="flex items-end gap-1 h-6 px-2" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((bar) => (
                      <motion.span
                        key={bar}
                        animate={
                          audioPlaying
                            ? { height: ['6px', `${14 + (bar % 3) * 6}px`, '8px'] }
                            : { height: '6px' }
                        }
                        transition={{
                          duration: 0.45 + bar * 0.1,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-1.5 rounded-full bg-sky-400"
                      />
                    ))}
                  </div>
                </div>

                <audio
                  ref={audioRef}
                  src={currentAudio.src}
                  onTimeUpdate={() => {
                    const el = audioRef.current
                    if (el) setAudioTime(el.currentTime)
                  }}
                  onLoadedMetadata={() => {
                    const el = audioRef.current
                    if (el) setAudioDuration(el.duration || 0)
                  }}
                  onEnded={() => setAudioPlaying(false)}
                />

                <div className="space-y-1">
                  <input
                    type="range"
                    aria-label="Seek audio"
                    min={0}
                    max={audioDuration || 100}
                    value={audioTime}
                    onChange={(e) => {
                      const val = Number(e.target.value)
                      setAudioTime(val)
                      if (audioRef.current) audioRef.current.currentTime = val
                    }}
                    className="w-full accent-sky-500 cursor-pointer h-1.5 rounded-lg"
                  />
                  <div className="flex justify-between text-[11px] font-bold text-sky-600">
                    <span>{formatTime(audioTime)}</span>
                    <span>{formatTime(audioDuration)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleAudioPlay}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-5 py-2 text-xs font-bold text-white shadow hover:brightness-105 cursor-pointer"
                    >
                      {audioPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                      {audioPlaying ? 'Pause' : 'Play Voice / Song'}
                    </button>

                    <button
                      type="button"
                      aria-label={audioMuted ? 'Unmute' : 'Mute'}
                      onClick={() => {
                        if (!audioRef.current) return
                        audioRef.current.muted = !audioRef.current.muted
                        setAudioMuted(audioRef.current.muted)
                      }}
                      className="rounded-full bg-white p-2 text-sky-700 border border-sky-200 hover:bg-sky-100 cursor-pointer"
                    >
                      {audioMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                  </div>

                  <a
                    href={currentAudio.src}
                    download={`${(currentAudio.title || 'jay-birthday-audio').replace(/\s+/g, '-')}.mp3`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-sky-700 border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer transition"
                  >
                    <Download className="h-3.5 w-3.5 text-sky-500" />
                    Download Audio
                  </a>
                </div>

                {audios.length > 1 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {audios.map((a, i) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => {
                          setAudioPlaying(false)
                          setAudioTime(0)
                          setActiveAudioIdx(i)
                        }}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer ${
                          i === activeAudioIdx
                            ? 'bg-sky-500 text-white'
                            : 'bg-white text-sky-700 border border-sky-200'
                        }`}
                      >
                        {a.title || `Track ${i + 1}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. CLEAN SURPRISE VIDEO FOR HIM (Directly Down Below the Music Player) */}
            {currentVideo && (
              <div className="rounded-3xl bg-gradient-to-br from-white via-sky-50 to-cyan-50 border-2 border-sky-300 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-sky-500" />
                  <h3 className="font-cinzel text-base sm:text-lg font-bold text-sky-900">
                    🎬 Surprise Video For Jay
                  </h3>
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-sky-950 border-2 border-white shadow-lg">
                  <video
                    ref={videoRef}
                    src={currentVideo.src}
                    poster={currentVideo.poster}
                    playsInline
                    onClick={toggleVideoPlay}
                    onTimeUpdate={() => {
                      const el = videoRef.current
                      if (el && el.duration) {
                        setVideoProgress((el.currentTime / el.duration) * 100)
                      }
                    }}
                    onEnded={() => setVideoPlaying(false)}
                    className="w-full max-h-[360px] object-contain cursor-pointer"
                  />
                  {!videoPlaying && (
                    <button
                      type="button"
                      onClick={toggleVideoPlay}
                      aria-label="Play surprise video"
                      className="absolute inset-0 bg-sky-950/30 flex items-center justify-center cursor-pointer group"
                    >
                      <div className="w-14 h-14 rounded-full bg-white/95 text-sky-600 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="h-6 w-6 ml-0.5 fill-sky-500" />
                      </div>
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    aria-label="Seek surprise video"
                    min={0}
                    max={100}
                    value={videoProgress}
                    onChange={(e) => {
                      const pct = Number(e.target.value)
                      setVideoProgress(pct)
                      const el = videoRef.current
                      if (el && el.duration) el.currentTime = (pct / 100) * el.duration
                    }}
                    className="w-full accent-sky-500 cursor-pointer h-1.5 rounded-lg"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleVideoPlay}
                        className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-1.5 text-xs font-bold text-white shadow hover:bg-sky-600 cursor-pointer"
                      >
                        {videoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                        {videoPlaying ? 'Pause' : 'Play Video'}
                      </button>
                      <button
                        type="button"
                        aria-label={videoMuted ? 'Unmute video' : 'Mute video'}
                        onClick={() => {
                          if (!videoRef.current) return
                          videoRef.current.muted = !videoRef.current.muted
                          setVideoMuted(videoRef.current.muted)
                        }}
                        className="rounded-full bg-white p-1.5 text-sky-700 border border-sky-200 cursor-pointer"
                      >
                        {videoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        aria-label="Fullscreen video"
                        onClick={() => videoRef.current?.requestFullscreen?.()}
                        className="rounded-full bg-white p-1.5 text-sky-700 border border-sky-200 cursor-pointer"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>

                    <a
                      href={currentVideo.src}
                      download={`${(currentVideo.title || 'jay-surprise-video').replace(/\s+/g, '-')}.mp4`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-sky-700 border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer transition"
                    >
                      <Download className="h-3.5 w-3.5 text-sky-500" />
                      Download Video
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  birthdayAudio.playPageTurn()
                  onNext()
                }}
                className="btn-sky-shimmer px-8 py-3.5 text-sm sm:text-base cursor-pointer"
              >
                Time For The Cake 🎂 ➜
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
