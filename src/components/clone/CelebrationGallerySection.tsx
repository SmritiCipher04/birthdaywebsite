import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ImagePlus, Video, Play, Sparkles, Trash2 } from 'lucide-react'
import { useMedia } from '@/context/MediaContext'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

const TRAIT_CARDS = [
  {
    emoji: '✨',
    title: '🌟 Bright Spirit',
    back: 'May every day ahead guide you toward joy, protect your peace, and keep your heart filled with warmth and confidence.',
  },
  {
    emoji: '🌙',
    title: '👑 Radiant Future',
    back: 'May all your hard work bloom into success, happiness, and every good thing your heart has been waiting for, Jay.',
  },
  {
    emoji: '🌟',
    title: 'Grace & Ease 🕊️',
    back: 'May life always feel lighter around you, bringing good health, gentle mornings, genuine smiles, and people who cherish you.',
  },
]

interface CelebrationGallerySectionProps {
  onOpenLightbox: (index: number) => void
  onSelectVideo: (video: VideoItem) => void
  onNext: () => void
}

export function CelebrationGallerySection({
  onOpenLightbox,
  onSelectVideo,
  onNext,
}: CelebrationGallerySectionProps) {
  const { photos, videos, addPhotos, addVideos, removeMedia, setStudioOpen } = useMedia()
  const [flippedTraits, setFlippedTraits] = useState<Record<number, boolean>>({})
  const [flippedPhotos, setFlippedPhotos] = useState<Record<string, boolean>>({})
  const photoRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLInputElement>(null)

  const photoSlots = photos.length > 0 ? photos : [null, null, null]

  return (
    <section className="w-full max-w-[1000px] mx-auto px-3 py-5">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-box p-6 sm:p-11 text-center"
      >
        <span className="date-badge mb-5">December 13th • Celebration</span>

        <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-sky-900">
          🎉 Happy Birthday 🎉
          <span className="block text-2xl sm:text-3xl mt-1.5 text-sky-600">Jay 💫</span>
        </h1>

        <p className="text-sky-800 text-base sm:text-lg italic font-semibold mt-3 max-w-2xl mx-auto">
          &ldquo;May your life always be filled with happiness, laughter, success, good health, and endless smiles. ☆&rdquo;
        </p>

        {/* 3 Trait 3D Flip Cards (cloned from .memories-grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-8">
          {TRAIT_CARDS.map((card, idx) => (
            <div
              key={card.title}
              onClick={() => {
                birthdayAudio.playPop(600 + idx * 40)
                setFlippedTraits((prev) => ({ ...prev, [idx]: !prev[idx] }))
              }}
              className={`flip-card h-60 ${flippedTraits[idx] ? 'flipped' : ''}`}
            >
              <div className="flip-inner">
                <div className="flip-front flex flex-col items-center justify-center p-5">
                  <span className="text-4xl">{card.emoji}</span>
                  <h3 className="mt-3 font-cinzel text-base font-bold text-sky-900">
                    {card.title}
                  </h3>
                  <p className="text-xs text-sky-600 mt-1.5">(Hover or Tap)</p>
                </div>
                <div className="flip-back flex items-center justify-center p-5">
                  <p className="text-sm leading-relaxed text-sky-900 font-medium">{card.back}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#photoGallery"
          onClick={() => birthdayAudio.playPop(620)}
          className="btn-sky-shimmer inline-flex items-center gap-2 px-6 py-2.5 text-sm mb-8"
        >
          ↓ Scroll To Photo Memories ↓
        </a>

        {/* Photo & Video Memories Section */}
        <div id="photoGallery" className="pt-7 border-t-2 border-dashed border-sky-300/60 space-y-5">
          <div className="space-y-2">
            <span className="date-badge">TIMELESS CHRONICLES</span>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-sky-900">
              📸 Our Beautiful Memories 📸
            </h2>
            <p className="text-sky-700 text-sm">
              Hover or tap any card to reveal the photo — add Jay&apos;s photos and videos anytime!
            </p>
          </div>

          {/* Easy Add Photos & Videos Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <input
              ref={photoRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  birthdayAudio.playSparkle()
                  void addPhotos(e.target.files)
                }
                e.target.value = ''
              }}
            />
            <input
              ref={videoRef}
              type="file"
              accept="video/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  birthdayAudio.playSparkle()
                  void addVideos(e.target.files)
                }
                e.target.value = ''
              }}
            />
            <button
              type="button"
              onClick={() => photoRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 text-xs font-bold shadow cursor-pointer transition"
            >
              <ImagePlus className="h-4 w-4" />
              Add Jay&apos;s Photos
            </button>
            <button
              type="button"
              onClick={() => videoRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-sky-50 text-sky-700 border border-sky-300 px-4 py-2 text-xs font-bold shadow-sm cursor-pointer transition"
            >
              <Video className="h-4 w-4 text-sky-500" />
              Add Jay&apos;s Videos
            </button>
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-800 px-4 py-2 text-xs font-bold cursor-pointer transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Manage Studio ({photos.length + videos.length})
            </button>
          </div>

          {/* 3-Column Photo Flip Cards (cloned from .photo-flip-grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
            {photoSlots.map((photo, idx) => {
              const slotId = photo?.id ?? `empty-${idx}`
              const isFlipped = !!flippedPhotos[slotId]
              return (
                <div
                  key={slotId}
                  onClick={() => {
                    birthdayAudio.playPop(650)
                    if (!photo) {
                      photoRef.current?.click()
                    } else if (isFlipped) {
                      onOpenLightbox(idx)
                    } else {
                      setFlippedPhotos((prev) => ({ ...prev, [slotId]: true }))
                    }
                  }}
                  className={`flip-card h-[380px] ${isFlipped ? 'flipped' : ''}`}
                >
                  <div className="flip-inner">
                    {/* Front Cover */}
                    <div className="flip-front flex flex-col items-center justify-center p-6 text-center space-y-3">
                      <div className="text-4xl">🩵</div>
                      <h4 className="font-cinzel text-base font-bold text-sky-900">
                        {photo ? `Memory #${idx + 1}` : `Photo Frame #${idx + 1}`}
                      </h4>
                      <p className="text-sm text-sky-800/80 leading-relaxed">
                        {photo
                          ? photo.caption || 'A special captured moment with Jay ✨'
                          : 'Tap to add one of your favorite photos of Jay here!'}
                      </p>
                      <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 text-white text-xs font-bold tracking-wider uppercase shadow-sm">
                        {photo ? 'Disclose Memory ✦' : '+ Add Photo ✦'}
                      </span>
                    </div>

                    {/* Back Photo */}
                    <div className="flip-back relative flex items-center justify-center bg-sky-50">
                      {photo ? (
                        <>
                          {photo.source !== 'folder' && (
                            <button
                              type="button"
                              aria-label="Remove photo"
                              title="Remove this photo"
                              onClick={(e) => {
                                e.stopPropagation()
                                birthdayAudio.playPop(420)
                                void removeMedia('photo', photo.id)
                              }}
                              className="absolute top-2.5 right-2.5 z-20 rounded-full bg-white/90 p-2 text-rose-500 shadow-md border border-rose-100 hover:bg-rose-500 hover:text-white transition cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <img
                            src={photo.src}
                            alt={photo.caption || `Jay memory ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                          <div className="absolute bottom-3 inset-x-3 bg-white/92 backdrop-blur-md border border-sky-200 rounded-xl py-1.5 px-2.5 text-xs font-bold text-sky-800 shadow">
                            {photo.caption || 'Tap to zoom ✨'}
                          </div>
                        </>
                      ) : (
                        <div className="p-6 text-sky-700 font-bold text-sm">
                          Tap to upload Jay&apos;s photo 📸
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Video Memories Grid */}
          {videos.length > 0 && (
            <div className="pt-6 space-y-4">
              <h3 className="font-cinzel text-xl font-bold text-sky-900">
                🎬 Special Video Moments 🎬
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {videos.map((v, i) => (
                  <motion.div
                    key={v.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    onClick={() => {
                      birthdayAudio.playPop(700)
                      onSelectVideo(v)
                    }}
                    className="relative rounded-2xl bg-white p-2.5 border border-sky-200 shadow-md text-left cursor-pointer group"
                  >
                    {v.source !== 'folder' && (
                      <button
                        type="button"
                        aria-label="Remove video"
                        title="Remove this video"
                        onClick={(e) => {
                          e.stopPropagation()
                          birthdayAudio.playPop(420)
                          void removeMedia('video', v.id)
                        }}
                        className="absolute top-4 right-4 z-20 rounded-full bg-white/90 p-1.5 text-rose-500 shadow-md border border-rose-100 hover:bg-rose-500 hover:text-white transition cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-sky-950">
                      {v.poster ? (
                        <img src={v.poster} alt={v.title || `Clip ${i + 1}`} className="w-full h-full object-cover" />
                      ) : (
                        <video src={v.src} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                      )}
                      <div className="absolute inset-0 bg-sky-950/30 flex items-center justify-center">
                        <div className="w-11 h-11 rounded-full bg-white/95 text-sky-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="h-5 w-5 ml-0.5 fill-sky-500" />
                        </div>
                      </div>
                    </div>
                    <p className="text-xs font-bold text-sky-800 mt-2 px-1 truncate">
                      {v.caption || v.title || `Video Moment ${i + 1}`}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            birthdayAudio.playPageTurn()
            onNext()
          }}
          className="btn-sky-shimmer px-8 py-3.5 text-base mt-8 cursor-pointer"
        >
          Unlock The Star Secret ➜
        </button>
      </motion.div>
    </section>
  )
}
