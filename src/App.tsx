import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MoreHorizontal, Music, Pause, Images, Lock, LayoutGrid, X } from 'lucide-react'
import { MediaProvider, useMedia } from '@/context/MediaContext'
import { PAGES_META } from '@/components/NavigationDock'
import { MediaStudioModal } from '@/components/MediaStudioModal'
import { LightboxModal } from '@/components/LightboxModal'
import { VideoPlayerModal } from '@/components/VideoPlayerModal'
import { PasscodeLockScreen } from '@/components/pages/PasscodeLockScreen'
import { IntroPuppyFlow } from '@/components/pages/IntroPuppyFlow'
import { DigitalCameraHeroPage } from '@/components/pages/DigitalCameraHeroPage'
import { InteractiveItemHubPage } from '@/components/pages/InteractiveItemHubPage'
import { MemoriesSearchPage } from '@/components/pages/MemoriesSearchPage'
import { MusicAndVideosPage } from '@/components/pages/MusicAndVideosPage'
import { Page2Celebration } from '@/components/pages/Page2Celebration'
import { LetterTornPaperPage } from '@/components/pages/LetterTornPaperPage'
import { FinalWishSurprisePage } from '@/components/pages/FinalWishSurprisePage'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

const PAGE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
  }),
}

function ScrapbookExperience() {
  const { photos, videos, setStudioOpen } = useMedia()
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isOverview, setIsOverview] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null)

  useEffect(() => {
    return birthdayAudio.subscribe(setMusicPlaying)
  }, [])

  const goToPage = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= PAGES_META.length) return
      setDirection(nextIdx >= pageIndex ? 1 : -1)
      setPageIndex(nextIdx)
      setIsOverview(false)
      setMenuOpen(false)
      birthdayAudio.playPageTurn()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [pageIndex]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isUnlocked || lightboxIdx !== null || activeVideo !== null) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight') goToPage(pageIndex + 1)
      if (e.key === 'ArrowLeft') goToPage(pageIndex - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isUnlocked, pageIndex, goToPage, lightboxIdx, activeVideo])

  const openLightboxSafe = (idx: number) => {
    if (photos.length === 0) return
    setLightboxIdx(Math.min(idx, photos.length - 1))
  }

  const renderCurrentPage = () => {
    switch (pageIndex) {
      case 0:
        return <IntroPuppyFlow onContinue={() => goToPage(1)} />
      case 1:
        return (
          <DigitalCameraHeroPage
            onNext={() => goToPage(2)}
            onOpenLightbox={openLightboxSafe}
          />
        )
      case 2:
        return (
          <InteractiveItemHubPage
            onOpenMemories={() => goToPage(3)}
            onOpenMusicVideos={() => goToPage(4)}
            onOpenCake={() => goToPage(5)}
            onOpenLetter={() => goToPage(6)}
            onNext={() => goToPage(3)}
          />
        )
      case 3:
        return (
          <MemoriesSearchPage
            onOpenLightbox={openLightboxSafe}
            onSelectVideo={setActiveVideo}
            onBackToHub={() => goToPage(2)}
            onNext={() => goToPage(4)}
          />
        )
      case 4:
        return (
          <MusicAndVideosPage
            onSelectVideo={setActiveVideo}
            onBackToHub={() => goToPage(2)}
            onNext={() => goToPage(6)}
          />
        )
      case 5:
        return (
          <Page2Celebration
            onBackToHub={() => goToPage(2)}
            onNext={() => goToPage(6)}
          />
        )
      case 6:
        return (
          <LetterTornPaperPage
            onBackToHub={() => goToPage(2)}
            onNext={() => goToPage(7)}
          />
        )
      case 7:
        return <FinalWishSurprisePage onBackToHub={() => goToPage(2)} />
      default:
        return null
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-sky-stripes">
      {/* Ultra-minimal floating corner controls (matches the tiny "..." pill in Screenshot 2!) */}
      <div className="fixed top-3 right-3 z-40 flex items-center gap-1.5">
        {isUnlocked && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              birthdayAudio.playPop(640)
              setStudioOpen(true)
            }}
            title="Add Jay's Photos & Videos"
            className="inline-flex items-center gap-1 rounded-full bg-sky-900/55 hover:bg-sky-900/75 text-white backdrop-blur-md px-2.5 py-1.5 text-xs font-bold shadow cursor-pointer transition"
          >
            <Images className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">+ Media</span>
            <span className="rounded-full bg-white/25 px-1.5 text-[10px]">
              {photos.length + videos.length}
            </span>
          </motion.button>
        )}

        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => birthdayAudio.toggleMusic()}
          aria-label={musicPlaying ? 'Pause music' : 'Play music'}
          title={musicPlaying ? 'Pause music' : 'Play music'}
          className="inline-flex items-center justify-center rounded-full bg-sky-900/55 hover:bg-sky-900/75 text-white backdrop-blur-md p-1.5 shadow cursor-pointer transition"
        >
          {musicPlaying ? <Pause className="h-3.5 w-3.5 animate-pulse" /> : <Music className="h-3.5 w-3.5" />}
        </motion.button>

        {isUnlocked && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open scrapbook menu"
            className="inline-flex items-center justify-center rounded-full bg-sky-900/55 hover:bg-sky-900/75 text-white backdrop-blur-md p-1.5 shadow cursor-pointer transition"
          >
            {menuOpen ? <X className="h-3.5 w-3.5" /> : <MoreHorizontal className="h-3.5 w-3.5" />}
          </motion.button>
        )}
      </div>

      {/* Compact Popover Menu when "..." is clicked */}
      <AnimatePresence>
        {menuOpen && isUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            className="fixed top-12 right-3 z-50 w-56 rounded-2xl bg-white/95 backdrop-blur-md border-2 border-sky-200 shadow-2xl p-2 space-y-1"
          >
            <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-500">
              Pages ({pageIndex + 1}/{PAGES_META.length})
            </div>
            {PAGES_META.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goToPage(idx)}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  idx === pageIndex
                    ? 'bg-sky-500 text-white'
                    : 'text-sky-800 hover:bg-sky-100'
                }`}
              >
                <span>
                  {p.emoji} {p.title}
                </span>
                <span className="opacity-70">{idx + 1}</span>
              </button>
            ))}
            <div className="border-t border-sky-100 pt-1 mt-1 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setIsOverview((v) => !v)
                  setMenuOpen(false)
                }}
                className="w-full flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 cursor-pointer"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                {isOverview ? 'Back to Slide' : 'All Pages Grid'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsUnlocked(false)
                  setIsOverview(false)
                  setMenuOpen(false)
                  setPageIndex(0)
                }}
                className="w-full flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5" />
                Lock Scrapbook
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Bleed Slides */}
      <main className="w-full min-h-screen">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.section
              key="passcode-gate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full min-h-screen"
            >
              <PasscodeLockScreen
                onUnlock={() => {
                  setIsUnlocked(true)
                  setPageIndex(0)
                }}
              />
            </motion.section>
          ) : isOverview ? (
            <motion.div
              key="overview-grid"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="min-h-screen w-full p-6 sm:p-10 max-w-5xl mx-auto flex flex-col justify-center space-y-5"
            >
              <div className="text-center space-y-1">
                <h2 className="font-script text-4xl sm:text-5xl text-sky-700">
                  Jay&apos;s Birthday Pages 🎀
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PAGES_META.map((page, idx) => (
                  <motion.button
                    key={page.id}
                    type="button"
                    whileHover={{ y: -5, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goToPage(idx)}
                    className="rounded-2xl bg-white/90 p-5 text-left border-2 border-sky-200 shadow-lg cursor-pointer flex flex-col justify-between min-h-[140px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{page.emoji}</span>
                      <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="font-script text-3xl text-sky-700 mt-3">{page.title}</h3>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait" custom={direction}>
              <motion.section
                key={pageIndex}
                custom={direction}
                variants={PAGE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="w-full min-h-screen"
              >
                {renderCurrentPage()}
              </motion.section>
            </AnimatePresence>
          )}
        </AnimatePresence>
      </main>

      <MediaStudioModal />
      <LightboxModal
        photos={photos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  )
}

export default function App() {
  return (
    <MediaProvider>
      <ScrapbookExperience />
    </MediaProvider>
  )
}
