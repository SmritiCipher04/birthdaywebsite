import { motion } from 'framer-motion'
import { Gift, Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  CutoutWord,
  GlowingButterfly,
  RippedLaceBorder,
  SkyRibbonBow,
  CuteCherries,
  WashiTape,
} from '@/components/ScrapbookDecorations'
import { ScrapbookPhotoFrame } from '@/components/ScrapbookPhotoFrame'
import { useMedia } from '@/context/MediaContext'
import { birthdayAudio } from '@/utils/sound'
import { fireSkyConfetti } from '@/utils/confetti'

interface Page1Props {
  onOpenSurprise: () => void
  onOpenLightbox: (index: number) => void
}

export function Page1Welcome({ onOpenSurprise, onOpenLightbox }: Page1Props) {
  const { photos } = useMedia()

  const handleEnter = () => {
    birthdayAudio.startMusic()
    birthdayAudio.playSparkle()
    fireSkyConfetti(0.6)
    onOpenSurprise()
  }

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] flex flex-col justify-between p-6 sm:p-10 pb-14 overflow-hidden">
      {/* Decorative top strip & ribbon */}
      <div className="flex items-start justify-between gap-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 border border-sky-200 shadow-sm"
        >
          <Heart className="h-4 w-4 text-sky-500 fill-sky-300 animate-pulse" />
          <span className="font-hand text-lg sm:text-xl text-sky-800 font-semibold">
            A Special Day for Someone Special ❤️
          </span>
        </motion.div>

        <div className="flex items-center gap-2">
          <CuteCherries size={38} />
          <SkyRibbonBow size={48} />
        </div>
      </div>

      {/* Center Scrapbook Collage Layout (matching Reference Slide 1) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-6 relative z-10">
        {/* Left: Angled Paper Slip + Polaroid Photo Frame */}
        <div className="md:col-span-4 flex justify-center">
          <div className="relative w-52 sm:w-56">
            {/* Tilted blank note card behind photo (from Reference Slide 1) */}
            <motion.div
              initial={{ opacity: 0, rotate: -14, scale: 0.9 }}
              animate={{ opacity: 1, rotate: -9, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="absolute -top-5 -right-5 w-44 h-52 bg-white/90 rounded-lg border border-sky-200 shadow-md bg-grid-paper pointer-events-none"
            />
            <WashiTape className="absolute -top-3 left-10 -rotate-6 z-20" />
            <ScrapbookPhotoFrame
              photo={photos[0]}
              onOpenLightbox={() => onOpenLightbox(0)}
              variant="polaroid"
              rotate={-4}
              showBunny
              className="relative z-10"
              aspectClass="aspect-[4/4.3]"
            />
          </div>
        </div>

        {/* Center/Right: Cut-out HAPPY BIRTHDAY + Jay Name Reveal + CTA */}
        <div className="md:col-span-8 flex flex-col items-center text-center space-y-5 relative">
          {/* Glowing Butterfly on the right (from Reference Slide 1) */}
          <div className="hidden sm:block absolute -top-8 right-2">
            <GlowingButterfly size={84} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-3"
          >
            <CutoutWord word="HAPPY" sizeClass="text-2xl sm:text-4xl" />
            <div>
              <CutoutWord word="BIRTHDAY" sizeClass="text-2xl sm:text-4xl" />
            </div>
          </motion.div>

          {/* Animated Name Reveal for Jay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 220, damping: 16 }}
            className="relative inline-block"
          >
            <span className="font-script text-6xl sm:text-7xl md:text-8xl bg-gradient-to-r from-sky-500 via-cyan-500 to-sky-700 bg-clip-text text-transparent drop-shadow-sm px-4 py-1 select-none">
              Jay
            </span>
            <motion.span
              animate={{ rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute -top-1 -right-3 text-2xl sm:text-3xl"
            >
              ✨
            </motion.span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="max-w-md text-sky-800/90 text-sm sm:text-base leading-relaxed bg-white/75 backdrop-blur-sm rounded-2xl px-5 py-3 border border-sky-200/80 shadow-sm"
          >
            Every page inside this little sky-blue scrapbook was made with warmth, smiles, and birthday magic just for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Button
              type="button"
              size="lg"
              onClick={handleEnter}
              className="text-base sm:text-lg px-8 py-6 rounded-full shadow-xl shadow-sky-300/60"
            >
              <Gift className="h-5 w-5 animate-bounce" />
              Open Your Birthday Surprise 🎁
              <Sparkles className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Ripped Lace Border (from Reference Slide 1) */}
      <RippedLaceBorder />
    </div>
  )
}
