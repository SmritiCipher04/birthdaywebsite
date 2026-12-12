import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PenLine, Check } from 'lucide-react'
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

    // Launch rising balloons (matching launchBalloons())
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
      {/* Rising Balloons Layer */}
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

export function BonusGiftSection({ onNext }: { onNext: () => void }) {
  const [revealed, setRevealed] = useState(false)

  const handleOpenGift = () => {
    if (revealed) return
    setRevealed(true)
    birthdayAudio.playGiftReveal()
    fireGrandCelebration()
  }

  return (
    <section className="w-full max-w-[620px] mx-auto px-3 py-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-box p-6 sm:p-11 text-center space-y-5"
      >
        <span className="date-badge">EXCLUSIVE BONUS</span>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-sky-900">
          🎁 One More Surprise, Just For You 🎁
        </h2>

        {!revealed ? (
          <div className="py-5 space-y-4">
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
              Tap the gift box to unwrap your special surprise, Jay! ✨
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="space-y-6"
          >
            {/* Glowing Aura Showcase Box */}
            <div className="relative bg-gradient-to-br from-white to-sky-100 border-2 border-sky-300 rounded-3xl p-6 max-w-md mx-auto shadow-xl">
              <div className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">
                ✨ Special Birthday Gift ✨
              </div>
              <h3 className="font-cinzel text-xl font-bold text-sky-900 mb-3">
                Endless Love, Smiles &amp; Best Wishes 🩵
              </h3>

              <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-full animate-aura-pulse"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(125,211,252,0.65), rgba(165,243,252,0.35), transparent 70%)',
                  }}
                />
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative z-10 text-8xl drop-shadow-lg select-none"
                >
                  💐
                </motion.div>
              </div>

              <p className="text-sky-800 text-sm leading-relaxed mt-2">
                &ldquo;May every second of your life be filled with sparkle, joy, and calm blue skies, Jay. ✨&rdquo;
              </p>
            </div>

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
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
