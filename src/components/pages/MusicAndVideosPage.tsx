import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, Video, ChevronRight, ArrowLeft } from 'lucide-react'
import { ScatteredStars, TornPaperCorners } from '@/components/ScrapbookDecorations'
import { useMedia } from '@/context/MediaContext'
import { VideoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

interface MusicAndVideosPageProps {
  onSelectVideo: (video: VideoItem) => void
  onBackToHub: () => void
  onNext: () => void
}

export function MusicAndVideosPage({
  onSelectVideo,
  onBackToHub,
  onNext,
}: MusicAndVideosPageProps) {
  const { videos, addVideos } = useMedia()
  const [musicPlaying, setMusicPlaying] = useState(false)
  const videoInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return birthdayAudio.subscribe(setMusicPlaying)
  }, [])

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] bg-sky-stripes overflow-hidden p-5 sm:p-8 flex flex-col justify-between">
      <ScatteredStars />
      <TornPaperCorners />

      {/* Center Player Card (matching Screenshot 2 Slide 13) */}
      <div className="relative z-10 max-w-2xl w-full mx-auto space-y-5 my-auto">
        <div className="rounded-3xl bg-white/95 border-2 border-sky-200 shadow-2xl overflow-hidden">
          {/* Sky-Blue Retro Music Banner */}
          <div className="bg-gradient-to-br from-sky-500 via-sky-400 to-cyan-400 p-6 sm:p-8 text-center text-white relative overflow-hidden">
            {/* Spinning Vinyl / Cassette Accent */}
            <motion.div
              animate={musicPlaying ? { rotate: 360 } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="mx-auto mb-3 w-20 h-20 rounded-full bg-white/20 border-4 border-white/80 flex items-center justify-center shadow-lg"
            >
              <div className="w-7 h-7 rounded-full bg-white text-sky-600 flex items-center justify-center font-bold text-xs">
                🩵
              </div>
            </motion.div>

            <h2 className="font-sticker text-2xl sm:text-4xl font-bold tracking-wide drop-shadow">
              HAPPY BIRTHDAY JAY
            </h2>
            <p className="font-hand text-xl sm:text-2xl text-sky-50 mt-0.5">
              Birthday Music Box &amp; Special Video Moments
            </p>
          </div>

          {/* Player Controls Bar (from Reference Slide 13) */}
          <div className="p-4 sm:p-5 space-y-3 bg-white">
            <div className="flex items-center justify-between text-xs font-bold text-sky-700">
              <span>Birthday Melody — For Jay</span>
              <span>{musicPlaying ? 'Playing ♪' : 'Paused'}</span>
            </div>
            <div className="h-1.5 rounded-full bg-sky-100 overflow-hidden">
              <motion.div
                animate={musicPlaying ? { x: ['-100%', '100%'] } : { x: '0%' }}
                transition={musicPlaying ? { duration: 3, repeat: Infinity, ease: 'linear' } : {}}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500"
              />
            </div>

            <div className="flex items-center justify-center gap-5 pt-1">
              <button
                type="button"
                aria-label="Replay chime"
                onClick={() => birthdayAudio.playSparkle()}
                className="p-2 text-sky-600 hover:bg-sky-50 rounded-full cursor-pointer"
              >
                <SkipBack className="h-5 w-5" />
              </button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => birthdayAudio.toggleMusic()}
                aria-label={musicPlaying ? 'Pause music' : 'Play music'}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 text-white shadow-lg flex items-center justify-center cursor-pointer"
              >
                {musicPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
              </motion.button>
              <button
                type="button"
                aria-label="Play chime"
                onClick={() => birthdayAudio.playGiftReveal()}
                className="p-2 text-sky-600 hover:bg-sky-50 rounded-full cursor-pointer"
              >
                <SkipForward className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Special Video Clips Strip */}
        <div className="rounded-2xl bg-white/90 border-2 border-sky-200 p-4 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-hand text-2xl font-bold text-sky-800 flex items-center gap-2">
              <Video className="h-5 w-5 text-sky-500" />
              Jay&apos;s Video Clips ({videos.length})
            </span>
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
            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="rounded-full bg-sky-500 px-4 py-1.5 text-xs font-bold text-white shadow hover:bg-sky-600 cursor-pointer"
            >
              + Add Videos
            </button>
          </div>

          {videos.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {videos.map((v, i) => (
                <motion.button
                  key={v.id}
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  onClick={() => onSelectVideo(v)}
                  className="relative aspect-video rounded-xl overflow-hidden bg-sky-950 border border-sky-200 shadow cursor-pointer group"
                >
                  {v.poster ? (
                    <img src={v.poster} alt={v.title || `Clip ${i + 1}`} className="w-full h-full object-cover" />
                  ) : (
                    <video src={v.src} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-sky-950/30 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-white/95 text-sky-600 flex items-center justify-center shadow">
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
      <div className="relative z-10 flex items-center justify-between pt-4 max-w-2xl w-full mx-auto">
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
