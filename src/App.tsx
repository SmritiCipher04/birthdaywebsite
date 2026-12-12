import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MediaProvider, useMedia } from '@/context/MediaContext'
import { InteractiveFloatingLayer } from '@/components/ScrapbookDecorations'
import { TopScrapbookBar, BottomScrapbookDock, PAGES_META } from '@/components/NavigationDock'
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
  const [isUnlocked, setIsUnlocked] = useState(false)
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

  // Keyboard arrow navigation when unlocked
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
            onNext={() => goToPage(5)}
          />
        )
      case 5:
        return <Page2Celebration />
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
    <div className="relative min-h-screen flex flex-col justify-between pb-4">
      <InteractiveFloatingLayer />

      <TopScrapbookBar
        isUnlocked={isUnlocked}
        currentPage={pageIndex}
        isOverview={isOverview}
        onToggleOverview={() => setIsOverview((v) => !v)}
        onSelectPage={goToPage}
        onLock={() => {
          setIsUnlocked(false)
          setIsOverview(false)
          setPageIndex(0)
        }}
      />

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-3 sm:px-5 pt-5">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.section
              key="passcode-gate"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.35 }}
              className="scrapbook-sheet rounded-[2rem] border-4 border-white overflow-hidden"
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

      {isUnlocked && !isOverview && (
        <BottomScrapbookDock
          currentPage={pageIndex}
          onPrev={() => goToPage(pageIndex - 1)}
          onNext={() => goToPage(pageIndex + 1)}
          onSelectPage={goToPage}
        />
      )}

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
