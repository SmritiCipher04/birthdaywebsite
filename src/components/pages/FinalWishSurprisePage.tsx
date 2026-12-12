import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PartyPopper, RotateCcw, Sparkles, ArrowLeft } from 'lucide-react'
import {
  ScatteredStars,
  TornPaperCorners,
  CutePuppyWithFlowers,
  CutoutWord,
} from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'
import { fireGrandCelebration, fireSkyConfetti } from '@/utils/confetti'

interface FinalWishSurprisePageProps {
  onBackToHub: () => void
}

export function FinalWishSurprisePage({ onBackToHub }: FinalWishSurprisePageProps) {
  const [giftOpened, setGiftOpened] = useState(false)

  const handleUnwrap = () => {
    setGiftOpened(true)
    birthdayAudio.playGiftReveal()
    fireGrandCelebration()
  }

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] bg-sky-stripes overflow-hidden p-6 sm:p-10 flex flex-col justify-between text-center">
      <ScatteredStars />
      <TornPaperCorners />

      {/* Center Wish + Interactive Gift Box (matching Screenshot 2 Slide 15!) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto space-y-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-hand text-3xl sm:text-5xl text-sky-700 font-bold leading-snug drop-shadow-sm"
        >
          May all the good things you&apos;ve been waiting for finally find you this year 💌
        </motion.h2>

        <AnimatePresence mode="wait">
          {!giftOpened ? (
            <motion.div
              key="gift-closed"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <CutePuppyWithFlowers size={155} />

              <motion.button
                type="button"
                onClick={handleUnwrap}
                animate={{ y: [0, -7, 0], rotate: [0, -2, 2, 0] }}
                transition={{ duration: 2.3, repeat: Infinity }}
                whileHover={{ scale: 1.09 }}
                whileTap={{ scale: 0.92 }}
                className="flex flex-col items-center cursor-pointer focus:outline-none group"
              >
                <svg width="145" height="145" viewBox="0 0 210 210" className="drop-shadow-xl">
                  <rect x="38" y="88" width="134" height="96" rx="14" fill="#38bdf8" stroke="#ffffff" strokeWidth="4" />
                  <rect x="93" y="88" width="24" height="96" fill="#ffffff" />
                  <rect x="28" y="62" width="154" height="32" rx="10" fill="#7dd3fc" stroke="#ffffff" strokeWidth="4" />
                  <rect x="93" y="62" width="24" height="32" fill="#ffffff" />
                  <path d="M105 62 C78 24, 52 38, 66 58 C74 68, 96 64, 105 62 Z" fill="#e0f2fe" stroke="#ffffff" strokeWidth="3" />
                  <path d="M105 62 C132 24, 158 38, 144 58 C136 68, 114 64, 105 62 Z" fill="#e0f2fe" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="105" cy="58" r="10" fill="#ffffff" stroke="#38bdf8" strokeWidth="3" />
                </svg>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-1.5 text-xs sm:text-sm font-bold text-sky-700 shadow-lg border border-sky-200 group-hover:bg-sky-50">
                  <Sparkles className="h-4 w-4 text-sky-500" />
                  Tap Gift Surprise! 🎁
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="gift-opened"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl bg-white/95 border-4 border-sky-200 p-6 sm:p-7 shadow-2xl space-y-4"
            >
              <CutoutWord word="HAPPY BIRTHDAY" sizeClass="text-lg sm:text-2xl" />
              <div className="font-script text-5xl sm:text-6xl text-sky-600">Jay! 🩵</div>
              <p className="text-sm sm:text-base text-sky-900/85">
                Wishing you the brightest, happiest birthday and an unforgettable year ahead!
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    birthdayAudio.playSparkle()
                    fireSkyConfetti(0.55)
                    fireGrandCelebration()
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-5 py-2 text-xs font-bold text-white shadow cursor-pointer"
                >
                  <PartyPopper className="h-4 w-4" />
                  More Confetti!
                </button>
                <button
                  type="button"
                  onClick={() => setGiftOpened(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-4 py-2 text-xs font-bold text-sky-700 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Wrap Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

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
        <span className="font-hand text-xl text-sky-700 font-bold">Made with 🩵 for Jay</span>
      </div>
    </div>
  )
}
