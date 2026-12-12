import { motion } from 'framer-motion'
import { ImagePlus } from 'lucide-react'
import { PhotoItem } from '@/data/media'
import { useMedia } from '@/context/MediaContext'
import { SkyRibbonBow, CuteBunny } from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'

interface ScrapbookPhotoFrameProps {
  photo?: PhotoItem
  onOpenLightbox?: () => void
  variant?: 'polaroid' | 'stamp' | 'gingham' | 'circle'
  showBow?: boolean
  showBunny?: boolean
  rotate?: number
  className?: string
  aspectClass?: string
}

export function ScrapbookPhotoFrame({
  photo,
  onOpenLightbox,
  variant = 'polaroid',
  showBow = false,
  showBunny = false,
  rotate = 0,
  className = '',
  aspectClass = 'aspect-[4/5]',
}: ScrapbookPhotoFrameProps) {
  const { setStudioOpen } = useMedia()

  const handleClick = () => {
    birthdayAudio.playPop(640)
    if (photo && onOpenLightbox) {
      onOpenLightbox()
    } else {
      setStudioOpen(true)
    }
  }

  const frameClasses = {
    polaroid: 'polaroid-frame',
    stamp: 'stamp-scallop p-3',
    gingham: 'bg-gingham-sky p-3.5 rounded-xl border-4 border-white shadow-xl',
    circle: 'rounded-full p-2 bg-white border-4 border-sky-200 shadow-xl',
  }[variant]

  return (
    <motion.div
      style={{ rotate }}
      whileHover={{ scale: 1.04, rotate: 0, y: -5 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      onClick={handleClick}
      className={`relative cursor-pointer group select-none ${frameClasses} ${className}`}
    >
      {showBow && (
        <div className="absolute -top-5 -right-4 z-20 pointer-events-none">
          <SkyRibbonBow size={46} />
        </div>
      )}

      {showBunny && (
        <div className="absolute -bottom-4 -left-3 z-20 pointer-events-none">
          <CuteBunny size={42} />
        </div>
      )}

      <div
        className={`relative overflow-hidden bg-gradient-to-br from-sky-50 to-sky-100 flex items-center justify-center ${
          variant === 'circle' ? 'rounded-full aspect-square' : `rounded-lg ${aspectClass}`
        }`}
      >
        {photo ? (
          <>
            <img
              src={photo.src}
              alt={photo.caption || "Jay's photo"}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-sky-900/0 group-hover:bg-sky-900/10 transition-colors" />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-4 gap-2 text-sky-600 group-hover:text-sky-700">
            <div className="rounded-full bg-white/90 p-3 shadow-sm border border-sky-200 group-hover:scale-110 transition-transform">
              <ImagePlus className="h-6 w-6 text-sky-500" />
            </div>
            <span className="font-hand text-lg leading-tight font-semibold">
              Add Jay&apos;s Photo
            </span>
          </div>
        )}
      </div>

      {variant === 'polaroid' && photo?.caption && (
        <p className="font-hand text-center text-lg text-sky-800 mt-2 truncate px-1">
          {photo.caption}
        </p>
      )}
    </motion.div>
  )
}
