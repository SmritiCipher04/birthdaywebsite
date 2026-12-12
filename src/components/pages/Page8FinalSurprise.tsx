import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, RotateCcw, PartyPopper, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  CutoutWord,
  RippedLaceBorder,
  SkyRibbonBow,
  GlowingButterfly,
} from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'
import { fireGrandCelebration, fireSkyConfetti } from '@/utils/confetti'

export function Page8FinalSurprise() {
  const [opened, setOpened] = useState(false)

  const handleOpenGift = () => {
    setOpened(true)
    birthdayAudio.playGiftReveal()
    fireGrandCelebration()
  }

  const handleCelebrateAgain = () => {
    birthdayAudio.playSparkle()
    fireSkyConfetti(0.55)
    fireGrandCelebration()
  }

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] p-6 sm:p-10 pb-16 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Top-Left Ribbon & Party Popper (matching Reference Slide 8) */}
      <div className="absolute top-5 left-5 flex items-center gap-2">
        <SkyRibbonBow size={48} />
        <motion.span
          animate={{ rotate: [-8, 8, -8] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-3xl select-none"
        >
          🎉
        </motion.span>
      </div>

      <div className="absolute top-5 right-5">
        <GlowingButterfly size={62} />
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="wrapped-gift"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            className="flex flex-col items-center space-y-6 relative z-10"
          >
            <h2 className="font-script text-4xl sm:text-5xl text-sky-700">
              One Last Surprise for Jay 🎁
            </h2>
            <p className="text-sm sm:text-base text-sky-700/85 max-w-md">
              Tap the sky-blue gift box below to unwrap your final birthday surprise!
            </p>

            {/* Interactive Large Gift Box */}
            <motion.button
              type="button"
              onClick={handleOpenGift}
              animate={{
                y: [0, -8, 0],
                rotate: [0, -2, 2, -2, 0],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.09 }}
              whileTap={{ scale: 0.92 }}
              className="relative cursor-pointer focus:outline-none group"
              aria-label="Open final birthday gift box"
            >
              <svg width="210" height="210" viewBox="0 0 210 210" className="drop-shadow-2xl">
                {/* Glow aura */}
                <circle cx="105" cy="112" r="88" fill="#bae6fd" opacity="0.4" />
                {/* Box Body */}
                <rect x="38" y="88" width="134" height="96" rx="14" fill="#38bdf8" stroke="#ffffff" strokeWidth="4" />
                {/* Vertical Ribbon */}
                <rect x="93" y="88" width="24" height="96" fill="#ffffff" />
                {/* Lid */}
                <rect x="28" y="62" width="154" height="32" rx="10" fill="#7dd3fc" stroke="#ffffff" strokeWidth="4" />
                <rect x="93" y="62" width="24" height="32" fill="#ffffff" />
                {/* Top Bow */}
                <path d="M105 62 C78 24, 52 38, 66 58 C74 68, 96 64, 105 62 Z" fill="#e0f2fe" stroke="#ffffff" strokeWidth="3" />
                <path d="M105 62 C132 24, 158 38, 144 58 C136 68, 114 64, 105 62 Z" fill="#e0f2fe" stroke="#ffffff" strokeWidth="3" />
                <circle cx="105" cy="58" r="10" fill="#ffffff" stroke="#38bdf8" strokeWidth="3" />
              </svg>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-bold text-sky-700 shadow-lg border border-sky-200 group-hover:bg-sky-50">
                <Sparkles className="h-4 w-4 text-sky-500" />
                Click to Unwrap!
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-finale"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="relative z-10 max-w-2xl space-y-6"
          >
            {/* Cut-out HAPPY BIRTHDAY + JAY finale (matching Reference Slide 8 center) */}
            <div className="space-y-3">
              <CutoutWord word="HAPPY BIRTHDAY" sizeClass="text-xl sm:text-3xl" />
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="font-script text-6xl sm:text-7xl text-sky-600 drop-shadow-sm"
              >
                Jay! 🩵
              </motion.div>
            </div>

            <div className="stamp-scallop bg-white/95 p-6 sm:p-8 space-y-4">
              <div className="flex justify-center gap-2 text-2xl">
                <span>🎂</span>
                <span>🎀</span>
                <span>✨</span>
                <span>🩵</span>
              </div>
              <p className="font-hand text-2xl sm:text-3xl text-sky-800 font-bold leading-snug">
                May your birthday be as bright, warm, and unforgettable as you are!
              </p>
              <p className="text-sm sm:text-base text-sky-900/85 leading-relaxed">
                Here&apos;s to another year of pure joy, endless smiles, cozy memories, and everything wonderful waiting just ahead for you, Jay. Happy Birthday!
              </p>
              <div className="flex items-center justify-center gap-2 pt-2 text-sky-600 font-semibold text-sm">
                <Heart className="h-4 w-4 fill-sky-400 text-sky-500 animate-pulse" />
                <span>Forever wishing you the happiest days</span>
                <Heart className="h-4 w-4 fill-sky-400 text-sky-500 animate-pulse" />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button type="button" onClick={handleCelebrateAgain}>
                <PartyPopper className="h-4 w-4" />
                More Confetti! 🎉
              </Button>
              <Button type="button" variant="outline" onClick={() => setOpened(false)}>
                <RotateCcw className="h-4 w-4" />
                Wrap Gift Again
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Ripped Lace Border (from Reference Slide 8) */}
      <RippedLaceBorder />
    </div>
  )
}
