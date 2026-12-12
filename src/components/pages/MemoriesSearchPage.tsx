import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Search, Camera, ImagePlus, Video, Play, ChevronRight, ArrowLeft } from 'lucide-react'
import { ScatteredStars, TornPaperCorners } from '@/components/ScrapbookDecorations'
import { useMedia } from '@/context/MediaContext'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

interface MemoriesSearchPageProps {
  onOpenLightbox: (index: number) => void
  onSelectVideo: (video: VideoItem) => void
  onBackToHub: () => void
  onNext: () => void
}

const SEARCH_TABS = ['All', 'Images', 'Videos', 'Memories'] as const

export function MemoriesSearchPage({
  onOpenLightbox,
  onSelectVideo,
  onBackToHub,
  onNext,
}: MemoriesSearchPageProps) {
  const { photos, videos, addPhotos, addVideos } = useMedia()
  const [activeTab, setActiveTab] = useState<(typeof SEARCH_TABS)[number]>('All')
  const [query, setQuery] = useState('Moments of us ❤️')
  const photoRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLInputElement>(null)

  const filteredPhotos = photos.filter((p) => {
    if (activeTab === 'Videos') return false
    if (!query || query === 'Moments of us ❤️') return true
    return (p.caption ?? '').toLowerCase().includes(query.toLowerCase())
  })

  const filteredVideos = videos.filter((v) => {
    if (activeTab === 'Images') return false
    if (!query || query === 'Moments of us ❤️') return true
    return (
      (v.caption ?? '').toLowerCase().includes(query.toLowerCase()) ||
      (v.title ?? '').toLowerCase().includes(query.toLowerCase())
    )
  })

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] bg-sky-stripes overflow-hidden p-4 sm:p-8 flex flex-col justify-between">
      <ScatteredStars />
      <TornPaperCorners />

      <div className="relative z-10 max-w-3xl w-full mx-auto space-y-4">
        {/* Colorful Google-style "Memories" Logo (matching Screenshot 2 Slide 12) */}
        <div className="text-center">
          <div className="font-sticker text-4xl sm:text-5xl font-bold tracking-tight inline-flex items-center gap-0.5 select-none drop-shadow-sm">
            <span className="text-sky-500">M</span>
            <span className="text-rose-400">e</span>
            <span className="text-amber-400">m</span>
            <span className="text-sky-500">o</span>
            <span className="text-emerald-400">r</span>
            <span className="text-rose-400">i</span>
            <span className="text-sky-600">e</span>
            <span className="text-amber-400">s</span>
          </div>
        </div>

        {/* Google Search Box Card */}
        <div className="rounded-3xl bg-white/95 border-2 border-sky-200 shadow-xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2 rounded-full border-2 border-sky-200 bg-sky-50/40 px-4 py-2 shadow-inner">
            <Search className="h-4 w-4 text-sky-500 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search memories"
              className="flex-1 bg-transparent text-sm sm:text-base font-semibold text-sky-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => photoRef.current?.click()}
              title="Add photos"
              className="text-sky-500 hover:text-sky-700 cursor-pointer"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>

          {/* Search Tabs + Quick Upload Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-2.5">
            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-bold">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    birthdayAudio.playPop(600)
                    setActiveTab(tab)
                  }}
                  className={`pb-1 transition cursor-pointer ${
                    activeTab === tab
                      ? 'text-sky-600 border-b-2 border-sky-500'
                      : 'text-sky-800/60 hover:text-sky-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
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
                className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700 hover:bg-sky-200 transition cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                + Photos
              </button>
              <button
                type="button"
                onClick={() => videoRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-sky-700 hover:bg-cyan-200 transition cursor-pointer"
              >
                <Video className="h-3.5 w-3.5" />
                + Videos
              </button>
            </div>
          </div>

          {/* Search Results Masonry/Grid */}
          {filteredPhotos.length === 0 && filteredVideos.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/50 p-8 text-center space-y-3">
              <p className="font-hand text-2xl text-sky-700 font-bold">
                No memories added yet — drop Jay&apos;s photos &amp; videos here!
              </p>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => photoRef.current?.click()}
                  className="rounded-full bg-sky-500 px-5 py-2 text-xs font-bold text-white shadow hover:bg-sky-600 cursor-pointer"
                >
                  Upload Photos 📸
                </button>
                <button
                  type="button"
                  onClick={() => videoRef.current?.click()}
                  className="rounded-full bg-white border border-sky-300 px-5 py-2 text-xs font-bold text-sky-700 shadow-sm hover:bg-sky-50 cursor-pointer"
                >
                  Upload Videos 🎬
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[320px] overflow-y-auto pr-1">
              {filteredPhotos.map((photo) => {
                const realIdx = photos.findIndex((p) => p.id === photo.id)
                return (
                  <motion.button
                    key={photo.id}
                    type="button"
                    whileHover={{ scale: 1.03, y: -2 }}
                    onClick={() => {
                      birthdayAudio.playPop(680)
                      onOpenLightbox(realIdx >= 0 ? realIdx : 0)
                    }}
                    className="group relative aspect-square rounded-xl overflow-hidden bg-sky-50 border-2 border-sky-100 shadow-sm cursor-pointer"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption || 'Memory'}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    {photo.caption && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-950/70 to-transparent p-2 text-left">
                        <p className="text-[11px] font-semibold text-white truncate">{photo.caption}</p>
                      </div>
                    )}
                  </motion.button>
                )
              })}

              {filteredVideos.map((video) => (
                <motion.button
                  key={video.id}
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  onClick={() => {
                    birthdayAudio.playPop(720)
                    onSelectVideo(video)
                  }}
                  className="group relative aspect-square rounded-xl overflow-hidden bg-sky-950 border-2 border-sky-200 shadow-sm cursor-pointer"
                >
                  {video.poster ? (
                    <img src={video.poster} alt={video.title || 'Video'} className="w-full h-full object-cover" />
                  ) : (
                    <video src={video.src} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-sky-950/30 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/95 text-sky-600 flex items-center justify-center shadow-lg">
                      <Play className="h-4 w-4 ml-0.5 fill-sky-500" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 flex items-center justify-between pt-4 max-w-3xl w-full mx-auto">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-1 rounded-full bg-white/90 px-4 py-1.5 font-hand text-xl text-sky-700 font-bold border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Items
        </button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            birthdayAudio.playPageTurn()
            onNext()
          }}
          aria-label="Next page"
          className="w-11 h-11 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 text-white shadow-lg border-2 border-white flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="h-6 w-6" />
        </motion.button>
      </div>
    </div>
  )
}
