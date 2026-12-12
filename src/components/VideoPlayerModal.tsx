import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Maximize2, X } from 'lucide-react'
import { VideoItem } from '@/data/media'

interface VideoPlayerModalProps {
  video: VideoItem | null
  onClose: () => void
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setIsPlaying(true)
    setProgress(0)
  }, [video?.id])

  useEffect(() => {
    if (!video) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [video, onClose])

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      void el.play()
      setIsPlaying(true)
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setIsMuted(el.muted)
  }

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-sky-950/80 backdrop-blur-md p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 18 }}
            transition={{ type: 'spring', stiffness: 250, damping: 24 }}
            className="relative w-full max-w-3xl rounded-3xl bg-white p-4 sm:p-5 shadow-2xl border-4 border-sky-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close video player"
              onClick={onClose}
              className="absolute -top-3 -right-3 z-20 rounded-full bg-sky-500 p-2.5 text-white shadow-lg hover:bg-sky-600 transition hover:scale-105 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative overflow-hidden rounded-2xl bg-sky-950 flex items-center justify-center">
              <video
                ref={videoRef}
                src={video.src}
                poster={video.poster}
                autoPlay
                playsInline
                onClick={togglePlay}
                onTimeUpdate={() => {
                  const el = videoRef.current
                  if (el && el.duration) {
                    setProgress((el.currentTime / el.duration) * 100)
                  }
                }}
                onEnded={() => setIsPlaying(false)}
                className="max-h-[65vh] w-full object-contain cursor-pointer"
              />
            </div>

            {/* Custom Sky-Blue Video Controls */}
            <div className="mt-3 space-y-2.5 px-1">
              <input
                type="range"
                aria-label="Seek video"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => {
                  const el = videoRef.current
                  const pct = Number(e.target.value)
                  setProgress(pct)
                  if (el && el.duration) {
                    el.currentTime = (pct / 100) * el.duration
                  }
                }}
                className="w-full accent-sky-500 cursor-pointer h-1.5 rounded-lg"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-1.5 text-xs font-bold text-white shadow hover:bg-sky-600 transition cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    onClick={toggleMute}
                    className="rounded-full bg-sky-100 p-2 text-sky-700 hover:bg-sky-200 transition cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Fullscreen"
                    onClick={() => videoRef.current?.requestFullscreen?.()}
                    className="rounded-full bg-sky-100 p-2 text-sky-700 hover:bg-sky-200 transition cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-hand text-xl text-sky-800 truncate max-w-[55%]">
                  {video.caption || video.title || 'Special Moment'}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
