import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { KeyRound, Check, Sparkles } from 'lucide-react'
import {
  ScallopedCircleFrame,
  CutePuppyWithFlowers,
  ConfusedPuppy,
  ScatteredStars,
  TornPaperCorners,
} from '@/components/ScrapbookDecorations'
import { getSavedPasscode, savePasscode } from '@/data/passcode'
import { birthdayAudio } from '@/utils/sound'
import { fireSkyConfetti, fireSparkleBurst } from '@/utils/confetti'

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'] as const

interface PasscodeLockScreenProps {
  onUnlock: () => void
}

export function PasscodeLockScreen({ onUnlock }: PasscodeLockScreenProps) {
  const [entered, setEntered] = useState<string[]>([])
  const [isWrong, setIsWrong] = useState(false)
  const [expectedCode, setExpectedCode] = useState(() => getSavedPasscode())
  const [showSettings, setShowSettings] = useState(false)
  const [newPinInput, setNewPinInput] = useState('')

  const handleDigit = useCallback(
    (key: string) => {
      if (isWrong) return
      if (key === '*') {
        birthdayAudio.playPop(420)
        setEntered([])
        return
      }
      if (key === '#') {
        birthdayAudio.playPop(460)
        setEntered((prev) => prev.slice(0, -1))
        return
      }
      if (entered.length >= 6) return
      birthdayAudio.playPop(540 + entered.length * 60)
      setEntered((prev) => [...prev, key])
    },
    [entered.length, isWrong]
  )

  const handleAttemptUnlock = useCallback(() => {
    const attempt = entered.join('')
    if (attempt.length < 6) return

    if (attempt === expectedCode) {
      birthdayAudio.startMusic()
      birthdayAudio.playSparkle()
      fireSkyConfetti(0.55)
      onUnlock()
    } else {
      birthdayAudio.playPop(260)
      setIsWrong(true)
    }
  }, [entered, expectedCode, onUnlock])

  // Keyboard support (0-9, Backspace, Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showSettings) return
      if (isWrong) {
        if (e.key === 'Enter' || e.key === ' ') {
          setIsWrong(false)
          setEntered([])
        }
        return
      }
      if (/^\d$/.test(e.key)) {
        handleDigit(e.key)
      } else if (e.key === 'Backspace') {
        handleDigit('#')
      } else if (e.key === 'Escape') {
        handleDigit('*')
      } else if (e.key === 'Enter' && entered.length === 6) {
        handleAttemptUnlock()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [entered.length, handleAttemptUnlock, handleDigit, isWrong, showSettings])

  return (
    <div className="relative min-h-screen w-full bg-sky-stripes overflow-hidden flex flex-col">
      <ScatteredStars />

      <AnimatePresence mode="wait">
        {isWrong ? (
          /* Slide 6: WRONG PASSCODE! */
          <motion.div
            key="wrong-passcode"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="relative z-10 flex-1 min-h-screen flex flex-col items-center justify-center text-center p-8 space-y-5"
          >
            <TornPaperCorners />

            <motion.h2
              animate={{ x: [-6, 6, -5, 5, 0] }}
              transition={{ duration: 0.45 }}
              className="font-sticker text-4xl sm:text-6xl font-bold text-sky-600 tracking-wide drop-shadow-sm"
            >
              WRONG PASSCODE!
            </motion.h2>

            <ConfusedPuppy size={205} />

            <p className="font-hand text-2xl sm:text-3xl text-sky-700 font-bold">
              Hint: &ldquo;our special dates&rdquo; 🩵
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => {
                birthdayAudio.playPop(580)
                setIsWrong(false)
                setEntered([])
              }}
              className="rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-10 py-3 font-hand text-3xl sm:text-4xl text-white font-bold shadow-lg border-2 border-white cursor-pointer"
            >
              Try again
            </motion.button>
          </motion.div>
        ) : (
          /* Slides 1–5: Full-Screen Split-Screen Passcode Lock */
          <motion.div
            key="keypad-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex-1 min-h-screen grid grid-cols-1 md:grid-cols-12 items-stretch"
          >
            {/* Left Half: Scalloped Circle Frame + Cute Puppy with Flowers Scene */}
            <div className="md:col-span-6 flex flex-col items-center justify-center p-6 sm:p-10 relative">
              <div
                onClick={(e) => {
                  birthdayAudio.playSparkle()
                  fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
                }}
                title="Tap for sparkles!"
              >
                <ScallopedCircleFrame>
                  <CutePuppyWithFlowers size={225} />
                </ScallopedCircleFrame>
              </div>
            </div>

            {/* Right Half: Crumpled Torn Sky-Blue Paper + Passcode Boxes + Keypad */}
            <div className="md:col-span-6 bg-crumpled-sky md:torn-left-edge flex flex-col items-center justify-center p-6 sm:p-9 relative">
              <div className="w-full max-w-xs flex flex-col items-center space-y-5">
                <div className="text-center space-y-1">
                  <h1 className="font-sticker text-2xl sm:text-3xl font-bold text-white drop-shadow-sm tracking-wide">
                    Enter a passcode
                  </h1>
                  <p className="font-hand text-xl text-white/95 font-bold drop-shadow-sm">
                    Hint: &ldquo;our special dates&rdquo; 🩵
                  </p>
                </div>

                {/* 6 Passcode Boxes */}
                <div className="grid grid-cols-6 gap-2 w-full max-w-[290px]">
                  {[0, 1, 2, 3, 4, 5].map((slot) => {
                    const filled = entered[slot] !== undefined
                    return (
                      <motion.div
                        key={slot}
                        animate={filled ? { scale: [1, 1.15, 1] } : {}}
                        transition={{ duration: 0.2 }}
                        className="h-11 sm:h-12 rounded-xl border-[3px] border-white bg-white/25 backdrop-blur-sm flex items-center justify-center shadow-inner"
                      >
                        {filled && (
                          <motion.span
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="text-xl sm:text-2xl font-bold text-white drop-shadow select-none"
                          >
                            ✻
                          </motion.span>
                        )}
                      </motion.div>
                    )
                  })}
                </div>

                {/* 3x4 Circular Keypad */}
                <div className="grid grid-cols-3 gap-3 sm:gap-3.5 pt-1">
                  {KEYPAD_KEYS.map((k) => (
                    <motion.button
                      key={k}
                      type="button"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.88 }}
                      onClick={() => handleDigit(k)}
                      aria-label={k === '*' ? 'Clear' : k === '#' ? 'Backspace' : `Digit ${k}`}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-sky-700 font-sticker text-2xl sm:text-3xl font-bold shadow-lg border-2 border-sky-100 flex items-center justify-center cursor-pointer hover:bg-sky-50 transition"
                    >
                      <span className={/\d/.test(k) ? 'underline decoration-2 underline-offset-2' : ''}>
                        {k}
                      </span>
                    </motion.button>
                  ))}
                </div>

                {/* UNLOCK button appears when 6 digits entered */}
                <div className="h-12 flex items-center justify-center">
                  <AnimatePresence>
                    {entered.length === 6 && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.7, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.93 }}
                        onClick={handleAttemptUnlock}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-2.5 font-sticker text-lg font-bold text-sky-700 shadow-xl border-2 border-sky-300 cursor-pointer hover:bg-sky-50"
                      >
                        <Sparkles className="h-4 w-4 text-sky-500" />
                        UNLOCK
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Subtle Change PIN Pill (keeps passcode secret) */}
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSettings((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-sky-800 shadow-sm hover:bg-white transition cursor-pointer"
                >
                  <KeyRound className="h-3 w-3 text-sky-600" />
                  <span>Hint: &ldquo;our special dates&rdquo; · Change PIN</span>
                </button>
              </div>

              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center gap-2 bg-white/95 rounded-full px-3 py-1.5 shadow-lg border border-sky-200"
                >
                  <input
                    type="text"
                    maxLength={6}
                    inputMode="numeric"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="6-digit PIN"
                    className="w-28 text-xs text-sky-900 font-bold bg-transparent focus:outline-none text-center"
                  />
                  <button
                    type="button"
                    disabled={newPinInput.length !== 6}
                    onClick={() => {
                      savePasscode(newPinInput)
                      setExpectedCode(newPinInput)
                      setNewPinInput('')
                      setShowSettings(false)
                      setEntered([])
                      birthdayAudio.playSparkle()
                    }}
                    className="rounded-full bg-sky-500 p-1 text-white disabled:opacity-40 cursor-pointer"
                    aria-label="Save new passcode"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
