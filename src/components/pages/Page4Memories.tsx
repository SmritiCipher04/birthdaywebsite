import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ImagePlus, LayoutGrid, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CutoutWord } from '@/components/ScrapbookDecorations'
import { ScrapbookPhotoFrame } from '@/components/ScrapbookPhotoFrame'
import { useMedia } from '@/context/MediaContext'
import { birthdayAudio } from '@/utils/sound'

interface Page4Props {
  onOpenLightbox: (index: number) => void
}

export function Page4Memories({ onOpenLightbox }: Page4Props) {
  const { photos, addPhotos, setStudioOpen } = useMedia()
  const [layoutMode, setLayoutMode] = useState<'polaroid' | 'masonry'>('polaroid')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const featuredThree = [photos[0], photos[1], photos[2]]
  const remainingPhotos = photos.slice(3)

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] p-6 sm:p-10 space-y-7 overflow-hidden">
      {/* Top Header (matching Reference Slide 4: script label + 3 frames + MEMORIES cutout) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-script text-3xl sm:text-4xl text-sky-600 block -mb-1">
            Our Memories 📸
          </span>
          <p className="text-xs sm:text-sm text-sky-700/80">
            Click any photo to view full-screen, or add more of Jay&apos;s favorite moments anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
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
          <Button
            type="button"
            size="sm"
            variant="soft"
            onClick={() => setLayoutMode((m) => (m === 'polaroid' ? 'masonry' : 'polaroid'))}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {layoutMode === 'polaroid' ? 'Masonry View' : 'Polaroid View'}
          </Button>
          <Button type="button" size="sm" onClick={() => fileInputRef.current?.click()}>
            <ImagePlus className="h-3.5 w-3.5" />
            Add Photos
          </Button>
        </div>
      </div>

      {/* Signature 3-Frame Scrapbook Strip (exact Reference Slide 4 composition!) */}
      <div className="rounded-3xl bg-gradient-to-br from-sky-100/70 via-white/80 to-cyan-100/70 border-2 border-sky-200 p-5 sm:p-7 shadow-inner">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 items-center">
          {featuredThree.map((photo, idx) => (
            <motion.div
              key={photo?.id ?? `slot-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <ScrapbookPhotoFrame
                photo={photo}
                onOpenLightbox={() => onOpenLightbox(idx)}
                variant="stamp"
                showBow
                showBunny
                rotate={idx === 0 ? -2 : idx === 2 ? 2 : 0}
                aspectClass="aspect-[4/4.6]"
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-sky-700 font-medium">
            <Sparkles className="h-4 w-4 text-sky-500" />
            <span>
              {photos.length === 0
                ? 'Tap any frame above to upload photos of Jay'
                : `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'} in Jay's gallery`}
            </span>
          </div>
          <CutoutWord word="MEMORIES" sizeClass="text-lg sm:text-2xl" />
        </div>
      </div>

      {/* Additional Photos Grid (Masonry or Polaroid) */}
      {remainingPhotos.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-hand text-2xl text-sky-700 font-bold">More Captured Moments</h3>
          {layoutMode === 'masonry' ? (
            <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
              {remainingPhotos.map((photo, offset) => {
                const realIdx = offset + 3
                return (
                  <motion.div
                    key={photo.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    onClick={() => {
                      birthdayAudio.playPop(680)
                      onOpenLightbox(realIdx)
                    }}
                    className="break-inside-avoid rounded-2xl bg-white p-2.5 border-2 border-sky-200 shadow-md cursor-pointer group"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption || `Memory ${realIdx + 1}`}
                      loading="lazy"
                      className="w-full h-auto rounded-xl object-cover"
                    />
                    {photo.caption && (
                      <p className="font-hand text-lg text-sky-800 text-center mt-2">{photo.caption}</p>
                    )}
                  </motion.div>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {remainingPhotos.map((photo, offset) => {
                const realIdx = offset + 3
                return (
                  <ScrapbookPhotoFrame
                    key={photo.id}
                    photo={photo}
                    onOpenLightbox={() => onOpenLightbox(realIdx)}
                    variant="polaroid"
                    rotate={offset % 2 === 0 ? -1.5 : 1.5}
                    aspectClass="aspect-[4/4]"
                  />
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Manage Gallery shortcut */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => setStudioOpen(true)}
          className="text-xs font-semibold text-sky-600 hover:text-sky-800 underline underline-offset-4 cursor-pointer"
        >
          Open Photo &amp; Video Studio to manage captions or add more
        </button>
      </div>
    </div>
  )
}
