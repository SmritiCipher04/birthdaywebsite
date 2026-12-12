import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { WashiTape, CuteBunny, CuteCherries } from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'
import { fireSparkleBurst } from '@/utils/confetti'

interface ButtonCharm {
  id: number
  bg: string
  ring: string
  holes: 2 | 4
  size: string
  note: string
}

// Playful Pastel Sky-Blue Button Collage (inspired by Reference Slide 2 left panel)
const BUTTON_CHARMS: ButtonCharm[] = [
  { id: 1, bg: 'bg-sky-200', ring: 'border-sky-300', holes: 4, size: 'w-14 h-14', note: 'Joy' },
  { id: 2, bg: 'bg-white', ring: 'border-sky-200', holes: 2, size: 'w-11 h-11', note: 'Smiles' },
  { id: 3, bg: 'bg-cyan-200', ring: 'border-cyan-300', holes: 4, size: 'w-16 h-16', note: 'Love' },
  { id: 4, bg: 'bg-sky-300', ring: 'border-sky-400', holes: 4, size: 'w-12 h-12', note: 'Luck' },
  { id: 5, bg: 'bg-indigo-100', ring: 'border-indigo-200', holes: 2, size: 'w-14 h-14', note: 'Peace' },
  { id: 6, bg: 'bg-sky-100', ring: 'border-sky-300', holes: 4, size: 'w-16 h-16', note: 'Magic' },
  { id: 7, bg: 'bg-rose-100', ring: 'border-rose-200', holes: 2, size: 'w-12 h-12', note: 'Warmth' },
  { id: 8, bg: 'bg-sky-400', ring: 'border-sky-500', holes: 4, size: 'w-14 h-14', note: 'Shine' },
  { id: 9, bg: 'bg-white', ring: 'border-sky-300', holes: 4, size: 'w-15 h-15', note: 'Dreams' },
  { id: 10, bg: 'bg-cyan-100', ring: 'border-cyan-300', holes: 2, size: 'w-12 h-12', note: 'Laughs' },
  { id: 11, bg: 'bg-sky-200', ring: 'border-sky-400', holes: 4, size: 'w-14 h-14', note: 'Hope' },
  { id: 12, bg: 'bg-amber-100', ring: 'border-amber-200', holes: 4, size: 'w-12 h-12', note: 'Cheers' },
]

export function Page3WishesCollage() {
  const [poppedWord, setPoppedWord] = useState<string>('Tap any pastel button!')

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] p-6 sm:p-10 flex flex-col justify-center overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Interactive Button Collage Grid (Reference Slide 2) */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-dots-sky border-2 border-sky-200/80 p-5 sm:p-6 shadow-inner relative">
            <div className="grid grid-cols-4 gap-3 sm:gap-4 place-items-center">
              {BUTTON_CHARMS.map((btn, idx) => (
                <motion.button
                  key={btn.id}
                  type="button"
                  onClick={(e) => {
                    birthdayAudio.playPop(500 + idx * 45)
                    fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
                    setPoppedWord(`${btn.note} for Jay ✨`)
                  }}
                  animate={{
                    y: [0, idx % 2 === 0 ? -4 : 4, 0],
                    rotate: [0, idx % 2 === 0 ? 5 : -5, 0],
                  }}
                  transition={{ duration: 3.5 + (idx % 4) * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.22, rotate: 18 }}
                  whileTap={{ scale: 0.85 }}
                  aria-label={`Interactive charm button ${btn.note}`}
                  className={`rounded-full ${btn.bg} border-4 ${btn.ring} shadow-md flex items-center justify-center cursor-pointer relative ${btn.size}`}
                >
                  <div className="inset-1.5 absolute rounded-full border border-white/70 pointer-events-none" />
                  <div className={`grid ${btn.holes === 4 ? 'grid-cols-2 gap-1.5' : 'grid-cols-2 gap-1.5'}`}>
                    {Array.from({ length: btn.holes }).map((_, h) => (
                      <span key={h} className="w-1.5 h-1.5 rounded-full bg-sky-700/45 shadow-inner" />
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>

            <motion.div
              key={poppedWord}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center font-hand text-xl text-sky-700 font-bold"
            >
              {poppedWord}
            </motion.div>
          </div>
        </div>

        {/* Right: Taped Scalloped Birthday Note Card (Reference Slide 2) */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, rotate: 2, y: 16 }}
            animate={{ opacity: 1, rotate: 1, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative max-w-md w-full"
          >
            {/* Washi tape strips on corners */}
            <WashiTape className="absolute -top-3 left-6 -rotate-12 z-20" />
            <WashiTape className="absolute -top-3 right-6 rotate-12 z-20" />

            <div className="stamp-card bg-white/95 p-7 sm:p-9 space-y-4 text-center relative">
              <div className="absolute -bottom-5 -right-3 z-20">
                <CuteBunny size={46} />
              </div>
              <div className="absolute -bottom-4 -left-3 z-20">
                <CuteCherries size={36} />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold text-sky-700">
                <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                BIRTHDAY NOTE
              </div>

              <h2 className="font-script text-4xl sm:text-5xl text-sky-600">
                To the Wonderful Jay
              </h2>

              <p className="text-sky-900/85 text-sm sm:text-base leading-relaxed">
                Happy Birthday! May each new chapter bring you deeper happiness, brighter mornings, calm skies, and endless reasons to smile.
              </p>
              <p className="text-sky-900/85 text-sm sm:text-base leading-relaxed">
                Thank you for bringing so much warmth and light just by being yourself. Keep shining, stay happy, and enjoy every second of today!
              </p>

              <div className="pt-2 flex items-center justify-center gap-2 text-sky-500">
                <Heart className="h-5 w-5 fill-sky-300 animate-pulse" />
                <span className="font-hand text-2xl text-sky-700">With lots of love</span>
                <Heart className="h-5 w-5 fill-sky-300 animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
