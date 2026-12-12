import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Heart } from 'lucide-react'
import { PhotoItem } from '@/data/media'
import { birthdayAudio } from '@/utils/sound'

interface LightboxModalProps {
  photos: PhotoItem[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined
  const current = activeIndex !== null ? photos[activeIndex] : null

  useEffect(() => {
    if (!isOpen || activeIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        birthdayAudio.playPageTurn()
        onChangeIndex((activeIndex + 1) % photos.length)
      }
      if (e.key === 'ArrowLeft') {
        birthdayAudio.playPageTurn()
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex])

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-sky-950/80 backdrop-blur-md p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="relative max-w-4xl w-full bg-white rounded-3xl p-3 sm:p-5 shadow-2xl border-4 border-sky-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={onClose}
              className="absolute -top-3 -right-3 z-20 rounded-full bg-sky-500 p-2.5 text-white shadow-lg hover:bg-sky-600 transition hover:scale-105 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-sky-50/70 rounded-2xl overflow-hidden min-h-[260px] max-h-[72vh]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.caption || 'Memory with Jay'}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl select-none"
                />
              </AnimatePresence>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => {
                      birthdayAudio.playPageTurn()
                      onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-sky-700 shadow-md hover:bg-sky-100 transition hover:scale-110 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => {
                      birthdayAudio.playPageTurn()
                      onChangeIndex((activeIndex + 1) % photos.length)
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 text-sky-700 shadow-md hover:bg-sky-100 transition hover:scale-110 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between px-2">
              <div className="flex items-center gap-2 text-sky-800">
                <Heart className="h-4 w-4 text-sky-500 fill-sky-300" />
                <span className="font-hand text-xl sm:text-2xl">
                  {current.caption || `Memory ${activeIndex + 1} of ${photos.length}`}
                </span>
              </div>
              <span className="text-xs font-semibold text-sky-500 bg-sky-100 px-3 py-1 rounded-full">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
