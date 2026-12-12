import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { ScatteredStars, TornPaperCorners } from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'

interface InteractiveItemHubPageProps {
  onOpenMemories: () => void
  onOpenLetter: () => void
  onOpenMusicVideos: () => void
  onOpenCake: () => void
  onNext: () => void
}

export function InteractiveItemHubPage({
  onOpenMemories,
  onOpenLetter,
  onOpenMusicVideos,
  onOpenCake,
  onNext,
}: InteractiveItemHubPageProps) {
  return (
    <div className="relative min-h-screen w-full bg-sky-stripes overflow-hidden flex flex-col items-center justify-between p-6 sm:p-10 text-center">
      <ScatteredStars />
      <TornPaperCorners />

      {/* Title (matching Screenshot 2 Slide 11) */}
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 font-hand text-4xl sm:text-6xl text-sky-700 font-bold pt-4"
      >
        click on each item to open
      </motion.h2>

      {/* 3 Big Clickable Scrapbook Items (exact Slide 11 composition: Camera, Envelope, Cassette) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 items-center justify-items-center my-auto w-full max-w-4xl py-6">
        {/* 1. Cute Yellow Camera -> Memories */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.12, y: -8, rotate: -4 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            birthdayAudio.playPop(660)
            onOpenMemories()
          }}
          className="flex flex-col items-center gap-2 cursor-pointer group focus:outline-none"
        >
          <svg width="165" height="140" viewBox="0 0 130 110" className="drop-shadow-xl">
            <rect x="26" y="14" width="28" height="12" rx="4" fill="#fbbf24" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="14" y="24" width="102" height="72" rx="18" fill="#fde047" stroke="#ffffff" strokeWidth="3.5" />
            <circle cx="65" cy="60" r="24" fill="#ffffff" stroke="#0c4a6e" strokeWidth="3" />
            <circle cx="65" cy="60" r="15" fill="#7dd3fc" stroke="#0c4a6e" strokeWidth="2.5" />
            <circle cx="60" cy="55" r="4" fill="#ffffff" opacity="0.9" />
            <circle cx="96" cy="40" r="6" fill="#ffffff" />
          </svg>
          <span className="font-hand text-2xl font-bold text-sky-800 bg-white/85 px-4 py-0.5 rounded-full shadow-sm group-hover:bg-sky-100">
            Memories 📸
          </span>
        </motion.button>

        {/* 2. Pastel Envelope -> Letter */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.12, y: -8, rotate: 4 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            birthdayAudio.playEnvelopeOpen()
            onOpenLetter()
          }}
          className="flex flex-col items-center gap-2 cursor-pointer group focus:outline-none"
        >
          <svg width="165" height="140" viewBox="0 0 130 110" className="drop-shadow-xl">
            <rect x="12" y="24" width="106" height="68" rx="12" fill="#bae6fd" stroke="#ffffff" strokeWidth="3.5" transform="rotate(-6 65 58)" />
            <polygon points="16,28 65,64 114,28" fill="#7dd3fc" stroke="#ffffff" strokeWidth="2.5" transform="rotate(-6 65 58)" />
            <path
              d="M65 52 C59 44, 49 48, 53 56 C56 62, 65 66, 65 66 C65 66, 74 62, 77 56 C81 48, 71 44, 65 52 Z"
              fill="#ffffff"
              transform="rotate(-6 65 58)"
            />
          </svg>
          <span className="font-hand text-2xl font-bold text-sky-800 bg-white/85 px-4 py-0.5 rounded-full shadow-sm group-hover:bg-sky-100">
            A Letter 💌
          </span>
        </motion.button>

        {/* 3. Retro Cassette Tape -> Music & Videos */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.12, y: -8, rotate: -3 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            birthdayAudio.playSparkle()
            onOpenMusicVideos()
          }}
          className="flex flex-col items-center gap-2 cursor-pointer group focus:outline-none"
        >
          <svg width="165" height="140" viewBox="0 0 130 110" className="drop-shadow-xl">
            <rect x="12" y="24" width="106" height="68" rx="10" fill="#1e293b" stroke="#ffffff" strokeWidth="3.5" transform="rotate(5 65 58)" />
            <rect x="22" y="34" width="86" height="36" rx="5" fill="#bae6fd" transform="rotate(5 65 58)" />
            <circle cx="46" cy="52" r="9" fill="#1e293b" stroke="#ffffff" strokeWidth="2" transform="rotate(5 65 58)" />
            <circle cx="84" cy="52" r="9" fill="#1e293b" stroke="#ffffff" strokeWidth="2" transform="rotate(5 65 58)" />
            <rect x="34" y="76" width="62" height="10" rx="3" fill="#38bdf8" transform="rotate(5 65 58)" />
          </svg>
          <span className="font-hand text-2xl font-bold text-sky-800 bg-white/85 px-4 py-0.5 rounded-full shadow-sm group-hover:bg-sky-100">
            Song &amp; Clips 📼
          </span>
        </motion.button>
      </div>

      {/* Bottom Controls: Cake Shortcut + Next Pill */}
      <div className="relative z-10 w-full flex items-center justify-between">
        <motion.button
          type="button"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => {
            birthdayAudio.playPop(700)
            onOpenCake()
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-5 py-2 font-hand text-xl text-sky-700 font-bold border-2 border-sky-200 shadow hover:bg-sky-50 cursor-pointer"
        >
          🎂 Make a Wish
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.08, x: 3 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => {
            birthdayAudio.playPageTurn()
            onNext()
          }}
          className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-6 py-2 font-hand text-2xl text-white font-bold shadow-lg border-2 border-white cursor-pointer"
        >
          Next
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      </div>
    </div>
  )
}
