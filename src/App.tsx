import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Images, Lock } from 'lucide-react'
import { MediaProvider, useMedia } from '@/context/MediaContext'
import {
  StarsCanvas,
  CursorSparkles,
  FloatingBearsLayer,
} from '@/components/CloneAmbientLayer'
import { PortalLockSection } from '@/components/clone/PortalLockSection'
import { CelebrationGallerySection } from '@/components/clone/CelebrationGallerySection'
import { ScratchVoucherSection } from '@/components/clone/ScratchVoucherSection'
import {
  LetterBoundSection,
  BonusGiftSection,
} from '@/components/clone/LetterAndGiftSections'
import { CakeFinaleSection } from '@/components/clone/CakeFinaleSection'
import { MediaStudioModal } from '@/components/MediaStudioModal'
import { LightboxModal } from '@/components/LightboxModal'
import { VideoPlayerModal } from '@/components/VideoPlayerModal'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

type CloneView = 'portal' | 'celebration' | 'scratch' | 'letter' | 'bonus' | 'cake'

const VIEW_STEPS: Array<{ id: CloneView; label: string }> = [
  { id: 'celebration', label: 'Memories' },
  { id: 'scratch', label: 'Voucher' },
  { id: 'letter', label: 'Letter' },
  { id: 'bonus', label: 'Surprise' },
  { id: 'cake', label: 'Cake' },
]

function ClonedBirthdayApp() {
  const { photos, videos, setStudioOpen } = useMedia()
  const [activeView, setActiveView] = useState<CloneView>('portal')
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null)

  useEffect(() => {
    return birthdayAudio.subscribe(setMusicPlaying)
  }, [])

  const goTo = (view: CloneView) => {
    setActiveView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openLightboxSafe = (idx: number) => {
    if (photos.length === 0) return
    setLightboxIdx(Math.min(idx, photos.length - 1))
  }

  return (
    <div className="relative min-h-screen w-full">
      <StarsCanvas />
      <CursorSparkles />
      <FloatingBearsLayer />

      {/* Top-Right Spinning Music Disc + Subtle Controls (cloned from .music-disk-btn) */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        {activeView !== 'portal' && (
          <>
            <button
              type="button"
              onClick={() => {
                birthdayAudio.playPop(640)
                setStudioOpen(true)
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md border border-sky-200 px-3 py-2 text-xs font-bold text-sky-800 shadow-md hover:bg-white cursor-pointer transition"
              title="Add Jay's Photos & Videos"
            >
              <Images className="h-3.5 w-3.5 text-sky-500" />
              <span className="hidden sm:inline">Add Photos/Videos</span>
              <span className="rounded-full bg-sky-100 px-1.5 text-[10px] text-sky-700">
                {photos.length + videos.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                birthdayAudio.playPop(500)
                goTo('portal')
              }}
              aria-label="Lock portal"
              title="Lock portal"
              className="w-10 h-10 rounded-full bg-white/85 backdrop-blur-md border border-sky-200 flex items-center justify-center text-sky-700 shadow-md hover:bg-white cursor-pointer transition"
            >
              <Lock className="h-4 w-4" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => birthdayAudio.toggleMusic()}
          title="Play / Pause Music"
          aria-label={musicPlaying ? 'Pause music' : 'Play music'}
          className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center shadow-lg cursor-pointer backdrop-blur-md transition-transform hover:scale-105 ${
            musicPlaying ? 'animate-disk' : ''
          }`}
          style={{
            background:
              'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(186,230,253,0.75), rgba(56,189,248,0.45))',
          }}
        >
          <span className="text-xl">{musicPlaying ? '🎶' : '🎵'}</span>
        </button>
      </div>

      {/* Main Content Wrapper */}
      <main className="relative z-10 w-full min-h-screen flex flex-col items-center justify-start pt-16 pb-12 px-2">
        {activeView !== 'portal' && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-2">
            {VIEW_STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  birthdayAudio.playPageTurn()
                  goTo(step.id)
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition cursor-pointer ${
                  activeView === step.id
                    ? 'bg-sky-500 text-white shadow'
                    : 'bg-white/75 text-sky-800 border border-sky-200 hover:bg-white'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="w-full flex justify-center"
          >
            {activeView === 'portal' && (
              <PortalLockSection onUnlock={() => goTo('celebration')} />
            )}
            {activeView === 'celebration' && (
              <CelebrationGallerySection
                onOpenLightbox={openLightboxSafe}
                onSelectVideo={setActiveVideo}
                onNext={() => goTo('scratch')}
              />
            )}
            {activeView === 'scratch' && (
              <ScratchVoucherSection onNext={() => goTo('letter')} />
            )}
            {activeView === 'letter' && (
              <LetterBoundSection onNext={() => goTo('bonus')} />
            )}
            {activeView === 'bonus' && (
              <BonusGiftSection onNext={() => goTo('cake')} />
            )}
            {activeView === 'cake' && (
              <CakeFinaleSection onRestart={() => goTo('celebration')} />
            )}
          </motion.div>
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
      <ClonedBirthdayApp />
    </MediaProvider>
  )
}
