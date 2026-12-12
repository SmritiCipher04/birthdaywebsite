import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MailOpen, PenLine, Check, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlowingButterfly, CuteBunny } from '@/components/ScrapbookDecorations'
import { ScrapbookPhotoFrame } from '@/components/ScrapbookPhotoFrame'
import { useMedia } from '@/context/MediaContext'
import { birthdayAudio } from '@/utils/sound'
import { fireSparkleBurst } from '@/utils/confetti'

const DEFAULT_LETTER = `Dear Jay,

Happy Birthday! Today is a celebration of the warmth, kindness, and light you bring into the world every single day.

I hope this year wraps you in calm blue skies, bright mornings, laughter that stays with you, and moments that make your heart genuinely happy.

Thank you for being so wonderfully you. No matter how many birthdays pass, you will always deserve the very best.

With all my love,
Always cheering for you 🩵`

const STORAGE_KEY = 'jay-birthday-letter-text'

interface Page6Props {
  onOpenLightbox: (index: number) => void
}

export function Page6LittleMessage({ onOpenLightbox }: Page6Props) {
  const { photos } = useMedia()
  const [isOpen, setIsOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [letterText, setLetterText] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LETTER
  })
  const [revealedChars, setRevealedChars] = useState(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, letterText)
  }, [letterText])

  // Typing / smooth text reveal once envelope opens
  useEffect(() => {
    if (!isOpen || isEditing) {
      return
    }
    setRevealedChars(0)
    const total = letterText.length
    const timer = window.setInterval(() => {
      setRevealedChars((prev) => {
        if (prev >= total) {
          window.clearInterval(timer)
          return total
        }
        return prev + 4
      })
    }, 18)
    return () => window.clearInterval(timer)
  }, [isOpen, isEditing, letterText])

  const handleOpenEnvelope = (e: React.MouseEvent) => {
    if (isOpen) return
    setIsOpen(true)
    birthdayAudio.playEnvelopeOpen()
    fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
  }

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] p-6 sm:p-10 flex flex-col justify-center overflow-hidden">
      <div className="text-center mb-6">
        <h2 className="font-script text-4xl sm:text-5xl text-sky-700">
          A Little Message 💌
        </h2>
        <p className="text-xs sm:text-sm text-sky-700/80 mt-1">
          {isOpen ? 'Your birthday letter is open' : 'Tap the sky-blue envelope to open your letter'}
        </p>
      </div>

      {/* Reference Slide 7 Composition: Gingham Framed Photo on Left + Open Envelope & Card on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Checkered Gingham Scalloped Photo Frame with Ribbon Bow */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-60 sm:w-64 relative">
            <ScrapbookPhotoFrame
              photo={photos[2] ?? photos[0]}
              onOpenLightbox={() => onOpenLightbox(photos[2] ? 2 : 0)}
              variant="gingham"
              showBow
              showBunny
              rotate={-2.5}
              aspectClass="aspect-[4/4.6]"
            />
          </div>
        </div>

        {/* Right: Interactive Animated Sky-Blue Envelope + Reveal Letter */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -16 }}
                whileHover={{ scale: 1.04, y: -4 }}
                onClick={handleOpenEnvelope}
                className="relative w-full max-w-md h-64 sm:h-72 rounded-3xl bg-gradient-to-br from-sky-200 via-sky-300 to-cyan-200 border-4 border-white shadow-2xl cursor-pointer flex items-center justify-center overflow-hidden select-none"
              >
                {/* Envelope Flap Triangles */}
                <div
                  className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-sky-100 to-sky-200 border-b-2 border-white/80 shadow-md"
                  style={{ clipPath: 'polygon(0 0, 50% 95%, 100% 0)' }}
                />
                <div
                  className="absolute inset-0 bg-white/25"
                  style={{ clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)' }}
                />

                {/* Butterfly Seal */}
                <div className="relative z-10 flex flex-col items-center gap-2 mt-4">
                  <div className="rounded-full bg-white/95 p-3 shadow-lg border-2 border-sky-200">
                    <GlowingButterfly size={54} />
                  </div>
                  <span className="font-hand text-2xl text-sky-900 font-bold bg-white/85 px-4 py-0.5 rounded-full shadow-sm">
                    Tap to Open 💌
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="open-letter"
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="relative w-full max-w-lg"
              >
                {/* Open Envelope Flap Backing (Reference Slide 7 style) */}
                <div className="absolute -top-6 -right-4 z-20">
                  <GlowingButterfly size={58} />
                </div>
                <div className="absolute -bottom-5 -left-4 z-20">
                  <CuteBunny size={44} />
                </div>

                <div className="stamp-scallop bg-white p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-sky-100 pb-3">
                    <div className="flex items-center gap-2 text-sky-700 font-hand text-2xl font-bold">
                      <MailOpen className="h-5 w-5 text-sky-500" />
                      <span>For Jay</span>
                      <Heart className="h-4 w-4 text-sky-400 fill-sky-300" />
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setIsEditing((v) => !v)}
                    >
                      {isEditing ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Save
                        </>
                      ) : (
                        <>
                          <PenLine className="h-3.5 w-3.5" />
                          Customize
                        </>
                      )}
                    </Button>
                  </div>

                  {isEditing ? (
                    <textarea
                      value={letterText}
                      onChange={(e) => setLetterText(e.target.value)}
                      rows={9}
                      className="w-full rounded-xl border-2 border-sky-200 bg-sky-50/50 p-3 text-sm text-sky-900 focus:outline-none focus:border-sky-400 leading-relaxed"
                    />
                  ) : (
                    <div className="whitespace-pre-line font-hand text-xl sm:text-2xl text-sky-900 leading-relaxed min-h-[210px]">
                      {letterText.slice(0, revealedChars)}
                      {revealedChars < letterText.length && (
                        <span className="inline-block w-0.5 h-5 bg-sky-400 animate-pulse ml-0.5 align-middle" />
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
