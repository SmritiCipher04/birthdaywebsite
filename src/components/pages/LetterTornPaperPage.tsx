import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PenLine, Check, ChevronRight, ArrowLeft, Heart } from 'lucide-react'
import { ScatteredStars, TornPaperCorners } from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'

const DEFAULT_LETTER = `Happy Birthday, Jay! ❤️

I honestly don't know how to put into words how grateful I am to celebrate you today. Thank you for bringing so much warmth, kindness, and laughter into every moment around you.

I hope this year brings you everything you've been wishing for — happiness, peace, bright mornings, and countless reasons to smile. Never forget how amazing, kind, and appreciated you are. You deserve nothing but the very best!`

const LETTER_KEY = 'jay-birthday-letter-text'

interface LetterTornPaperPageProps {
  onBackToHub: () => void
  onNext: () => void
}

export function LetterTornPaperPage({ onBackToHub, onNext }: LetterTornPaperPageProps) {
  const [letterText, setLetterText] = useState(() => localStorage.getItem(LETTER_KEY) || DEFAULT_LETTER)
  const [isEditing, setIsEditing] = useState(false)
  const [revealed, setRevealed] = useState(0)

  useEffect(() => {
    localStorage.setItem(LETTER_KEY, letterText)
  }, [letterText])

  useEffect(() => {
    if (isEditing) return
    setRevealed(0)
    const timer = window.setInterval(() => {
      setRevealed((prev) => {
        if (prev >= letterText.length) {
          window.clearInterval(timer)
          return letterText.length
        }
        return prev + 4
      })
    }, 16)
    return () => window.clearInterval(timer)
  }, [isEditing, letterText])

  return (
    <div className="relative min-h-screen w-full bg-sky-stripes overflow-hidden p-6 sm:p-10 flex flex-col justify-between">
      <ScatteredStars />
      {/* Torn sky-blue paper frame around top & sides (exact Slide 14 look!) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-24 bg-crumpled-sky opacity-90 z-0"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 55%, 82% 85%, 64% 48%, 45% 88%, 25% 52%, 10% 82%, 0 60%)' }}
        aria-hidden="true"
      />
      <TornPaperCorners />

      {/* Center Letter Card (matching Screenshot 2 Slide 14) */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative z-10 max-w-2xl w-full mx-auto my-auto rounded-3xl bg-white/95 border-4 border-sky-200 shadow-2xl p-6 sm:p-9 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-sky-100 pb-3">
          <div className="flex items-center gap-2 font-hand text-2xl sm:text-3xl text-sky-700 font-bold">
            <Heart className="h-5 w-5 text-sky-500 fill-sky-300 animate-pulse" />
            <span>A Letter for Jay</span>
          </div>
          <button
            type="button"
            onClick={() => setIsEditing((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold text-sky-700 hover:bg-sky-200 transition cursor-pointer"
          >
            {isEditing ? <Check className="h-3.5 w-3.5" /> : <PenLine className="h-3.5 w-3.5" />}
            {isEditing ? 'Done' : 'Edit Letter'}
          </button>
        </div>

        {isEditing ? (
          <textarea
            value={letterText}
            onChange={(e) => setLetterText(e.target.value)}
            rows={9}
            className="w-full rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-4 text-sm sm:text-base text-sky-900 focus:outline-none focus:border-sky-400 leading-relaxed"
          />
        ) : (
          <div className="whitespace-pre-line font-hand text-xl sm:text-2xl text-sky-900 leading-relaxed min-h-[240px] text-center">
            {letterText.slice(0, revealed)}
            {revealed < letterText.length && (
              <span className="inline-block w-0.5 h-5 bg-sky-400 animate-pulse ml-0.5 align-middle" />
            )}
          </div>
        )}
      </motion.div>

      {/* Bottom Controls */}
      <div className="relative z-10 flex items-center justify-between pt-4 max-w-2xl w-full mx-auto">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-1 rounded-full bg-white/90 px-4 py-1.5 font-hand text-xl text-sky-700 font-bold border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Items
        </button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            birthdayAudio.playPageTurn()
            onNext()
          }}
          aria-label="Next page"
          className="w-11 h-11 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 text-white shadow-lg border-2 border-white flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="h-6 w-6" />
        </motion.button>
      </div>
    </div>
  )
}
