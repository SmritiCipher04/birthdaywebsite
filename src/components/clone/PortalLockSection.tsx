import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ChubbyBearMascot } from '@/components/CloneAmbientLayer'
import { DEFAULT_PASSCODE } from '@/data/passcode'
import { birthdayAudio } from '@/utils/sound'
import { fireSkyConfetti } from '@/utils/confetti'

const DIGITS = [
  ['1', '2', '3', '4', '5'],
  ['6', '7', '8', '9', '0'],
]

interface PortalLockSectionProps {
  onUnlock: () => void
}

export function PortalLockSection({ onUnlock }: PortalLockSectionProps) {
  const [entered, setEntered] = useState<string[]>([])
  const [shake, setShake] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const expectedCode = DEFAULT_PASSCODE

  const handleDigit = useCallback(
    (d: string) => {
      if (entered.length >= 6) return
      setErrorMsg('')
      birthdayAudio.playPop(540 + entered.length * 60)
      setEntered((prev) => [...prev, d])
    },
    [entered.length]
  )

  const handleBackspace = useCallback(() => {
    setErrorMsg('')
    birthdayAudio.playPop(440)
    setEntered((prev) => prev.slice(0, -1))
  }, [])

  const checkWord = useCallback(() => {
    const attempt = entered.join('')
    if (attempt.length < 6) {
      setErrorMsg('Enter all 6 digits first ✨')
      setShake(true)
      window.setTimeout(() => setShake(false), 360)
      return
    }
    if (attempt === expectedCode) {
      birthdayAudio.startMusic()
      birthdayAudio.playSparkle()
      fireSkyConfetti(0.6)
      onUnlock()
    } else {
      birthdayAudio.playPop(250)
      setShake(true)
      setErrorMsg('Wrong PIN! Hint: "our special dates" 🩵')
      window.setTimeout(() => {
        setShake(false)
        setEntered([])
      }, 420)
    }
  }, [entered, expectedCode, onUnlock])

  // Auto-check on 6th digit or allow Enter
  useEffect(() => {
    if (entered.length === 6) {
      const t = window.setTimeout(() => checkWord(), 240)
      return () => window.clearTimeout(t)
    }
  }, [entered.length, checkWord])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) handleDigit(e.key)
      else if (e.key === 'Backspace') handleBackspace()
      else if (e.key === 'Enter') checkWord()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleDigit, handleBackspace, checkWord])

  return (
    <section className="w-full flex justify-center py-6 px-3">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="cute-portal-card w-full max-w-[440px] px-5 sm:px-7 pt-9 pb-7 text-center relative"
      >
        {/* Floating Corner Bows */}
        <span className="absolute -top-4 -left-3 text-3xl -rotate-12 drop-shadow select-none">
          🎀
        </span>
        <span className="absolute -top-4 -right-3 text-3xl rotate-12 drop-shadow select-none">
          🎀
        </span>

        <ChubbyBearMascot onTap={() => birthdayAudio.playSparkle()} />

        {/* Cute Badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1 bg-white rounded-full text-xs font-bold text-sky-600 border border-sky-200 shadow-sm mb-2">
          <span>🩵 Special Surprise 🩵</span>
        </div>

        <h1 className="font-cinzel text-2xl sm:text-[1.65rem] font-extrabold text-sky-900">
          Happy Birthday Jay ✨
        </h1>

        <p className="text-sky-700 text-sm font-medium mt-1">
          Enter the 6-digit PIN · Hint:{' '}
          <span className="font-bold text-sky-600">&ldquo;our special dates&rdquo;</span> 🩵
        </p>

        {/* 6 Bubble Passcode Slots */}
        <motion.div
          animate={shake ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.35 }}
          className="flex justify-center gap-2 sm:gap-2.5 my-5"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const filled = entered[i] !== undefined
            return (
              <motion.div
                key={i}
                animate={filled ? { scale: [0.85, 1.12, 1.04], y: -3 } : { scale: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`w-11 h-12 sm:w-12 sm:h-14 rounded-2xl flex items-center justify-center text-xl font-extrabold transition-all ${
                  filled
                    ? 'bg-gradient-to-br from-sky-50 to-sky-100 border-2 border-sky-400 text-sky-600 shadow-md shadow-sky-200'
                    : 'bg-white/95 border-2 border-dashed border-sky-300 text-sky-300 shadow-inner'
                }`}
              >
                {filled ? '🩵' : ''}
              </motion.div>
            )
          })}
        </motion.div>

        {errorMsg && (
          <p className="text-xs font-bold text-rose-500 mb-3 animate-pulse">{errorMsg}</p>
        )}

        {/* Tactile 3D Keypad */}
        <div className="max-w-[330px] mx-auto space-y-2.5">
          {DIGITS.map((row, rIdx) => (
            <div key={rIdx} className="grid grid-cols-5 gap-2">
              {row.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDigit(d)}
                  className="h-12 rounded-2xl bg-white border border-sky-200 text-sky-900 text-lg font-extrabold shadow-[0_4px_0_#bae6fd] hover:bg-sky-50 hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#bae6fd] transition-all cursor-pointer"
                >
                  {d}
                </button>
              ))}
            </div>
          ))}

          {/* Action Row */}
          <div className="flex justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Delete digit"
              className="w-20 h-12 rounded-2xl bg-sky-100 border border-sky-200 text-sky-800 text-base font-extrabold shadow-[0_4px_0_#7dd3fc] hover:bg-sky-200 active:translate-y-1 active:shadow-[0_1px_0_#7dd3fc] transition-all cursor-pointer"
            >
              ⌫
            </button>
            <button
              type="button"
              onClick={() => {
                birthdayAudio.playPop(740)
                setEntered([])
                setErrorMsg('')
              }}
              className="w-20 h-12 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 text-xs font-extrabold shadow-[0_4px_0_#bae6fd] hover:bg-sky-100 active:translate-y-1 active:shadow-[0_1px_0_#bae6fd] transition-all cursor-pointer"
            >
              CLEAR
            </button>
            <button
              type="button"
              onClick={checkWord}
              className="w-24 h-12 rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-500 border border-sky-300 text-white text-sm font-extrabold shadow-[0_4px_0_#0284c7] hover:brightness-105 active:translate-y-1 active:shadow-[0_1px_0_#0284c7] transition-all cursor-pointer"
            >
              OK 🩵
            </button>
          </div>
        </div>

        {/* Footer Signature & PIN Hint */}
        <div className="mt-5 space-y-1.5">
          <p className="text-xs font-bold text-sky-600 bg-sky-50 inline-block px-3.5 py-1 rounded-full border border-sky-200">
            PIN Hint: &ldquo;our special dates&rdquo; 🩵
          </p>
          <p className="text-sky-600/80 text-xs font-semibold">
            Crafted with lots of love for Jay 🧸🩵
          </p>
        </div>
      </motion.div>
    </section>
  )
}
