import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Film, Play, Video, Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CutoutWord, CuteCherries, SkyRibbonBow } from '@/components/ScrapbookDecorations'
import { ScrapbookPhotoFrame } from '@/components/ScrapbookPhotoFrame'
import { useMedia } from '@/context/MediaContext'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

interface Page5Props {
  onSelectVideo: (video: VideoItem) => void
  onOpenLightbox: (index: number) => void
}

export function Page5SpecialMoments({ onSelectVideo, onOpenLightbox }: Page5Props) {
  const { photos, videos, addVideos } = useMedia()
  const videoInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] p-6 sm:p-10 space-y-8 overflow-hidden">
      {/* Top Scrapbook Hero Composition (matching Reference Slide 5!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Circular Sticker Frame + Party Hat & Balloons + Cutout Badge */}
        <div className="lg:col-span-5 flex flex-col items-center relative">
          <div className="relative w-48 sm:w-52">
            {/* Cute SVG Party Hat on top of circle frame */}
            <motion.svg
              width="58"
              height="62"
              viewBox="0 0 60 64"
              className="absolute -top-9 left-8 z-20 drop-shadow"
              animate={{ rotate: [-6, 4, -6] }}
              transition={{ duration: 3, repeat: Infinity }}
              aria-hidden="true"
            >
              <polygon points="30,6 8,56 52,56" fill="#7dd3fc" stroke="#ffffff" strokeWidth="3" />
              <line x1="18" y1="34" x2="42" y2="34" stroke="#ffffff" strokeWidth="3" strokeDasharray="4 4" />
              <circle cx="30" cy="6" r="6" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
            </motion.svg>

            {/* Floating Mini Balloons */}
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              className="absolute -top-3 -right-4 text-3xl z-20 select-none"
            >
              🎈
            </motion.span>
            <motion.span
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.3, repeat: Infinity, delay: 0.4 }}
              className="absolute top-8 -right-8 text-2xl z-20 select-none"
            >
              🩵
            </motion.span>

            <ScrapbookPhotoFrame
              photo={photos[1] ?? photos[0]}
              onOpenLightbox={() => onOpenLightbox(photos[1] ? 1 : 0)}
              variant="circle"
            />
          </div>

          <div className="mt-4">
            <CutoutWord word="MOMENTS" sizeClass="text-xl sm:text-2xl" />
          </div>
        </div>

        {/* Right: Soft Sky-Blue Giant Heart Card + Ribbon Gift (from Reference Slide 5) */}
        <div className="lg:col-span-7 flex flex-col items-center text-center relative">
          <h2 className="font-script text-4xl sm:text-5xl text-sky-700 mb-3">
            Special Moments 🎬
          </h2>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative w-full max-w-md rounded-[2.2rem] bg-gradient-to-br from-sky-200/80 via-sky-100/90 to-white border-4 border-white p-6 sm:p-7 shadow-xl"
          >
            <div className="absolute -top-4 left-6">
              <Heart className="h-9 w-9 text-sky-400 fill-sky-300 drop-shadow" />
            </div>
            <div className="absolute -bottom-4 -right-3">
              <SkyRibbonBow size={50} />
            </div>
            <div className="absolute -top-3 right-6">
              <CuteCherries size={34} />
            </div>

            <p className="font-hand text-2xl text-sky-800 font-bold mb-1">
              Moments Worth Replaying Forever
            </p>
            <p className="text-sm text-sky-900/80 leading-relaxed mb-4">
              Every laugh, every candid smile, and every little video clip of Jay belongs right here in motion.
            </p>

            <input
              ref={videoInputRef}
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
            <Button type="button" onClick={() => videoInputRef.current?.click()}>
              <Film className="h-4 w-4" />
              Add Jay&apos;s Videos
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-sticker text-lg text-sky-800 flex items-center gap-2">
            <Video className="h-5 w-5 text-sky-500" />
            <span>Video Reels ({videos.length})</span>
          </h3>
        </div>

        {videos.length === 0 ? (
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => videoInputRef.current?.click()}
            className="w-full rounded-3xl border-2 border-dashed border-sky-300 bg-white/75 p-10 text-center space-y-3 hover:border-sky-400 hover:bg-sky-50/80 transition cursor-pointer"
          >
            <div className="mx-auto w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center text-sky-500 shadow-sm">
              <Play className="h-7 w-7 ml-0.5" />
            </div>
            <p className="font-hand text-2xl text-sky-800 font-bold">
              Click here to add Jay&apos;s special video clips
            </p>
            <p className="text-xs text-sky-600 max-w-md mx-auto">
              Each video gets an automatic thumbnail card and opens in a custom sky-blue cinema player (or place files in <code className="bg-sky-100 px-1.5 py-0.5 rounded">src/assets/media/videos/</code>).
            </p>
          </motion.button>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((video, idx) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => {
                  birthdayAudio.playPop(650)
                  onSelectVideo(video)
                }}
                className="group rounded-2xl bg-white p-3 border-2 border-sky-200 shadow-lg cursor-pointer"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-sky-950 flex items-center justify-center">
                  {video.poster ? (
                    <img
                      src={video.poster}
                      alt={video.title || 'Video thumbnail'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={video.src}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-sky-900/25 group-hover:bg-sky-900/15 transition flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/95 text-sky-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="h-5 w-5 ml-0.5 fill-sky-500" />
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between px-1">
                  <p className="font-hand text-xl text-sky-800 truncate">
                    {video.caption || video.title || `Moment ${idx + 1}`}
                  </p>
                  <Sparkles className="h-4 w-4 text-sky-400 shrink-0" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
