import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Music,
  Pause,
  Images,
  LayoutGrid,
  Sparkles,
  Lock,
} from 'lucide-react'
import { birthdayAudio } from '@/utils/sound'
import { useMedia } from '@/context/MediaContext'

export interface PageMeta {
  id: number
  title: string
  emoji: string
}

export const PAGES_META: PageMeta[] = [
  { id: 0, title: 'Surprise?', emoji: '🐶' },
  { id: 1, title: 'Camera Hero', emoji: '📷' },
  { id: 2, title: 'Open Items', emoji: '✨' },
  { id: 3, title: 'Memories', emoji: '🔍' },
  { id: 4, title: 'Song & Clips', emoji: '📼' },
  { id: 5, title: 'Cake & Wish', emoji: '🎂' },
  { id: 6, title: 'Letter', emoji: '💌' },
  { id: 7, title: 'Final Gift', emoji: '🎁' },
]

interface TopBarProps {
  isUnlocked: boolean
  currentPage: number
  isOverview: boolean
  onToggleOverview: () => void
  onSelectPage: (idx: number) => void
  onLock: () => void
}

export function TopScrapbookBar({
  isUnlocked,
  currentPage,
  isOverview,
  onToggleOverview,
  onSelectPage,
  onLock,
}: TopBarProps) {
  const [musicPlaying, setMusicPlaying] = useState(false)
  const { setStudioOpen, photos, videos } = useMedia()

  useEffect(() => {
    return birthdayAudio.subscribe(setMusicPlaying)
  }, [])

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-5xl px-3 sm:px-4">
      <div className="glass-sky rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            if (!isUnlocked) return
            birthdayAudio.playPageTurn()
            onSelectPage(0)
          }}
          className="flex items-center gap-2 text-sky-800 font-bold cursor-pointer hover:opacity-80 transition"
        >
          <span className="text-lg">🩵</span>
          <span className="font-script text-2xl sm:text-3xl leading-none text-sky-700">
            Jay&apos;s Birthday
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {isUnlocked && (
            <>
              <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-sky-100/90 px-3 py-1 text-xs font-bold text-sky-700">
                <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                {PAGES_META[currentPage]?.emoji} {PAGES_META[currentPage]?.title} ({currentPage + 1}/{PAGES_META.length})
              </span>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  birthdayAudio.playPop(640)
                  setStudioOpen(true)
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-sky-700 border border-sky-200 shadow-sm hover:bg-sky-50 transition cursor-pointer"
              >
                <Images className="h-3.5 w-3.5 text-sky-500" />
                <span className="hidden sm:inline">Add Photos/Videos</span>
                <span className="rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] text-sky-700">
                  {photos.length + videos.length}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  birthdayAudio.playPop(580)
                  onToggleOverview()
                }}
                aria-label="Toggle all pages overview"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border shadow-sm transition cursor-pointer ${
                  isOverview
                    ? 'bg-sky-500 text-white border-sky-500'
                    : 'bg-white text-sky-700 border-sky-200 hover:bg-sky-50'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{isOverview ? 'Back' : 'All Pages'}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  birthdayAudio.playPop(500)
                  onLock()
                }}
                title="Lock scrapbook"
                aria-label="Lock scrapbook"
                className="inline-flex items-center justify-center rounded-full bg-white p-1.5 text-sky-700 border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5" />
              </motion.button>
            </>
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => birthdayAudio.toggleMusic()}
            aria-label={musicPlaying ? 'Pause birthday music' : 'Play birthday music'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm transition cursor-pointer ${
              musicPlaying
                ? 'bg-gradient-to-r from-sky-400 to-cyan-500 text-white'
                : 'bg-white text-sky-700 border border-sky-200 hover:bg-sky-50'
            }`}
          >
            {musicPlaying ? (
              <Pause className="h-3.5 w-3.5 animate-pulse" />
            ) : (
              <Music className="h-3.5 w-3.5 text-sky-500" />
            )}
            <span className="hidden sm:inline">{musicPlaying ? 'Music On' : 'Music'}</span>
          </motion.button>
        </div>
      </div>
    </header>
  )
}

interface BottomNavProps {
  currentPage: number
  onPrev: () => void
  onNext: () => void
  onSelectPage: (idx: number) => void
}

export function BottomScrapbookDock({
  currentPage,
  onPrev,
  onNext,
  onSelectPage,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Scrapbook page navigation"
      className="mx-auto max-w-5xl px-3 sm:px-4 mt-5 mb-6"
    >
      <div className="glass-sky rounded-full px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
        <motion.button
          type="button"
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.93 }}
          disabled={currentPage === 0}
          onClick={onPrev}
          className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-sky-700 border border-sky-200 shadow-sm hover:bg-sky-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </motion.button>

        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5 px-1">
          {PAGES_META.map((p, idx) => {
            const active = idx === currentPage
            return (
              <motion.button
                key={p.id}
                type="button"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onSelectPage(idx)}
                title={`Page ${idx + 1}: ${p.title}`}
                aria-label={`Go to page ${idx + 1}: ${p.title}`}
                className={`rounded-full transition-all cursor-pointer flex items-center gap-1 font-bold text-xs ${
                  active
                    ? 'bg-gradient-to-r from-sky-400 to-cyan-500 text-white px-3 py-1.5 shadow-md'
                    : 'bg-white/85 text-sky-700 hover:bg-sky-100 px-2.5 py-1.5 border border-sky-200/80'
                }`}
              >
                <span>{p.emoji}</span>
                {active && <span className="hidden md:inline">{p.title}</span>}
              </motion.button>
            )
          })}
        </div>

        <motion.button
          type="button"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.93 }}
          disabled={currentPage === PAGES_META.length - 1}
          onClick={onNext}
          className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-lg disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>
    </nav>
  )
}
