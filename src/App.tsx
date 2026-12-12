import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MediaProvider, useMedia } from '@/context/MediaContext'
import { InteractiveFloatingLayer } from '@/components/ScrapbookDecorations'
import { TopScrapbookBar, BottomScrapbookDock, PAGES_META } from '@/components/NavigationDock'
import { MediaStudioModal } from '@/components/MediaStudioModal'
import { LightboxModal } from '@/components/LightboxModal'
import { VideoPlayerModal } from '@/components/VideoPlayerModal'
import { Page1Welcome } from '@/components/pages/Page1Welcome'
import { Page2Celebration } from '@/components/pages/Page2Celebration'
import { Page3WishesCollage } from '@/components/pages/Page3WishesCollage'
import { Page4Memories } from '@/components/pages/Page4Memories'
import { Page5SpecialMoments } from '@/components/pages/Page5SpecialMoments'
import { Page6LittleMessage } from '@/components/pages/Page6LittleMessage'
import { Page7FavoritePerson } from '@/components/pages/Page7FavoritePerson'
import { Page8FinalSurprise } from '@/components/pages/Page8FinalSurprise'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

const PAGE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? 70 : -70,
    opacity: 0,
    scale: 0.96,
    rotateY: direction > 0 ? 6 : -6,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -70 : 70,
    opacity: 0,
    scale: 0.96,
    rotateY: direction > 0 ? -6 : 6,
  }),
}

function ScrapbookExperience() {
  const { photos } = useMedia()
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isOverview, setIsOverview] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null)

  const goToPage = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= PAGES_META.length) return
      setDirection(nextIdx >= pageIndex ? 1 : -1)
      setPageIndex(nextIdx)
      setIsOverview(false)
      birthdayAudio.playPageTurn()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [pageIndex]
  )

  // Keyboard arrow page turns (when modals are closed)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx !== null || activeVideo !== null) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight') goToPage(pageIndex + 1)
      if (e.key === 'ArrowLeft') goToPage(pageIndex - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pageIndex, goToPage, lightboxIdx, activeVideo])

  const openLightboxSafe = (idx: number) => {
    if (photos.length === 0) return
    setLightboxIdx(Math.min(idx, photos.length - 1))
  }

  const renderCurrentPage = () => {
    switch (pageIndex) {
      case 0:
        return (
          <Page1Welcome
            onOpenSurprise={() => goToPage(1)}
            onOpenLightbox={openLightboxSafe}
          />
        )
      case 1:
        return <Page2Celebration />
      case 2:
        return <Page3WishesCollage />
      case 3:
        return <Page4Memories onOpenLightbox={openLightboxSafe} />
      case 4:
        return (
          <Page5SpecialMoments
            onSelectVideo={setActiveVideo}
            onOpenLightbox={openLightboxSafe}
          />
        )
      case 5:
        return <Page6LittleMessage onOpenLightbox={openLightboxSafe} />
      case 6:
        return <Page7FavoritePerson />
      case 7:
        return <Page8FinalSurprise />
      default:
        return null
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col justify-between pb-4">
      <InteractiveFloatingLayer />

      <TopScrapbookBar
        currentPage={pageIndex}
        isOverview={isOverview}
        onToggleOverview={() => setIsOverview((v) => !v)}
        onSelectPage={goToPage}
      />

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-3 sm:px-5 pt-5">
        <AnimatePresence mode="wait">
          {isOverview ? (
            /* 2x4 Reference Scrapbook Grid Overview! */
            <motion.div
              key="overview-grid"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div className="text-center space-y-1">
                <h2 className="font-script text-4xl sm:text-5xl text-sky-700">
                  Jay&apos;s Birthday Scrapbook Pages 🎀
                </h2>
                <p className="text-xs sm:text-sm text-sky-700/80">
                  Choose any scrapbook page to jump straight in!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PAGES_META.map((page, idx) => (
                  <motion.button
                    key={page.id}
                    type="button"
                    whileHover={{ y: -6, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goToPage(idx)}
                    className={`scrapbook-sheet rounded-2xl p-5 text-left transition cursor-pointer flex flex-col justify-between min-h-[150px] border-2 ${
                      idx === pageIndex ? 'border-sky-400 ring-2 ring-sky-300' : 'border-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{page.emoji}</span>
                      <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                        Page {idx + 1}
                      </span>
                    </div>
                    <div className="mt-4">
                      <h3 className="font-script text-3xl text-sky-700">{page.title}</h3>
                      <p className="text-xs text-sky-600 mt-0.5">Tap to open page →</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Active Interactive Scrapbook Sheet with Reactive Page Transitions */
            <div className="perspective-[1400px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.section
                  key={pageIndex}
                  custom={direction}
                  variants={PAGE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 25,
                    mass: 0.9,
                  }}
                  className="scrapbook-sheet rounded-[2rem] border-4 border-white overflow-hidden"
                >
                  {renderCurrentPage()}
                </motion.section>
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>
      </main>

      {!isOverview && (
        <BottomScrapbookDock
          currentPage={pageIndex}
          onPrev={() => goToPage(pageIndex - 1)}
          onNext={() => goToPage(pageIndex + 1)}
          onSelectPage={goToPage}
        />
      )}

      {/* Modals */}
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
