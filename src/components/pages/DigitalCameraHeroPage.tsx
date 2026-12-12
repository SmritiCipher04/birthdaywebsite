import { motion } from 'framer-motion'
import { Camera, ImagePlus, ChevronRight } from 'lucide-react'
import {
  CutoutWord,
  ScatteredStars,
  TornPaperCorners,
} from '@/components/ScrapbookDecorations'
import { useMedia } from '@/context/MediaContext'
import { birthdayAudio } from '@/utils/sound'
import { fireSkyConfetti } from '@/utils/confetti'

interface DigitalCameraHeroPageProps {
  onNext: () => void
  onOpenLightbox: (index: number) => void
}

export function DigitalCameraHeroPage({
  onNext,
  onOpenLightbox,
}: DigitalCameraHeroPageProps) {
  const { photos, setStudioOpen } = useMedia()
  const coverPhoto = photos[0]

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] bg-sky-stripes overflow-hidden flex flex-col items-center justify-between p-6 sm:p-10 text-center">
      <ScatteredStars />
      <TornPaperCorners />

      {/* Top Cut-out "HaPpYy" (matching Screenshot 2 Slide 10) */}
      <div className="relative z-10 pt-2">
        <CutoutWord word="HaPpYy" sizeClass="text-2xl sm:text-4xl md:text-5xl" />
      </div>

      {/* Center: Cute Retro Digital Camera framing Jay's Photo + Party-Hat Puppy */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6 my-4">
        {/* Cute Party-Hat Puppy on Left */}
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="hidden sm:flex flex-col items-center"
        >
          <svg width="95" height="115" viewBox="0 0 100 120" fill="none" aria-hidden="true">
            {/* Party hat */}
            <polygon points="50,6 32,42 68,42" fill="#7dd3fc" stroke="#0c4a6e" strokeWidth="2" />
            <circle cx="50" cy="6" r="5" fill="#fde047" stroke="#0c4a6e" strokeWidth="1.5" />
            {/* Puppy */}
            <ellipse cx="50" cy="70" rx="24" ry="22" fill="#ffffff" stroke="#0c4a6e" strokeWidth="2.2" />
            <ellipse cx="26" cy="72" rx="7" ry="15" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2" />
            <ellipse cx="74" cy="72" rx="7" ry="15" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2" />
            <circle cx="42" cy="68" r="2.8" fill="#0c4a6e" />
            <circle cx="58" cy="68" r="2.8" fill="#0c4a6e" />
            <ellipse cx="50" cy="75" rx="3.5" ry="2.5" fill="#0c4a6e" />
            <ellipse cx="50" cy="102" rx="18" ry="14" fill="#ffffff" stroke="#0c4a6e" strokeWidth="2.2" />
          </svg>
        </motion.div>

        {/* Retro Silver Digital Camera Body */}
        <motion.div
          whileHover={{ scale: 1.04, rotate: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            birthdayAudio.playPop(640)
            if (coverPhoto) {
              onOpenLightbox(0)
            } else {
              setStudioOpen(true)
            }
          }}
          className="relative w-72 sm:w-84 rounded-3xl bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300 p-4 sm:p-5 border-4 border-white shadow-2xl cursor-pointer select-none"
        >
          {/* Party Hat Sticker on top-right of camera */}
          <svg
            width="44"
            height="48"
            viewBox="0 0 50 54"
            className="absolute -top-7 right-5 rotate-12 drop-shadow pointer-events-none"
            aria-hidden="true"
          >
            <polygon points="25,4 6,46 44,46" fill="#38bdf8" stroke="#ffffff" strokeWidth="2.5" />
            <circle cx="25" cy="4" r="4.5" fill="#fde047" />
          </svg>

          {/* Top camera bar */}
          <div className="flex items-center justify-between mb-2.5 px-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-sky-400 border border-white shadow-inner" />
              <span className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                JAY-CAM 🩵
              </span>
            </div>
            <div className="w-8 h-4 rounded bg-slate-700 border border-slate-400" />
          </div>

          <div className="grid grid-cols-12 gap-2.5 items-center">
            {/* LCD Screen holding Jay's Photo */}
            <div className="col-span-9 aspect-[4/3] rounded-xl bg-sky-50 border-[3px] border-slate-700 overflow-hidden flex items-center justify-center shadow-inner relative group">
              {coverPhoto ? (
                <img
                  src={coverPhoto.src}
                  alt={coverPhoto.caption || 'Jay'}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-3 text-sky-600 gap-1.5">
                  <ImagePlus className="h-7 w-7 text-sky-500" />
                  <span className="font-hand text-base font-bold leading-tight">
                    Tap to add Jay&apos;s photo
                  </span>
                </div>
              )}
              <span className="absolute bottom-1 right-1.5 text-[9px] font-mono bg-black/55 text-white px-1.5 py-0.5 rounded">
                REC ●
              </span>
            </div>

            {/* Camera D-Pad Buttons */}
            <div className="col-span-3 flex flex-col items-center gap-2">
              <div className="w-11 h-11 rounded-full bg-slate-300 border-2 border-white shadow-inner flex items-center justify-center">
                <Camera className="h-4 w-4 text-slate-600" />
              </div>
              <span className="w-3 h-3 rounded-full bg-rose-400 border border-white" />
              <span className="w-3 h-3 rounded-full bg-sky-400 border border-white" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Cut-out "BiRtHdAy" + Jay Name + Next Pill */}
      <div className="relative z-10 w-full flex flex-col items-center gap-3">
        <CutoutWord word="BiRtHdAy" sizeClass="text-2xl sm:text-4xl md:text-5xl" />
        <div className="w-full flex items-center justify-between pt-1">
          <span className="font-script text-3xl sm:text-4xl text-sky-700">
            for Jay 🩵
          </span>
          <motion.button
            type="button"
            whileHover={{ scale: 1.08, x: 3 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => {
              birthdayAudio.playSparkle()
              fireSkyConfetti(0.6)
              onNext()
            }}
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-6 py-2 font-hand text-2xl text-white font-bold shadow-lg border-2 border-white cursor-pointer"
          >
            Next
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
