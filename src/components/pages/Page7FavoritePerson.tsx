import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, Flower2 } from 'lucide-react'
import { BinderClip, WashiTape, CuteBunny } from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'
import { fireSparkleBurst } from '@/utils/confetti'

const BIRTHDAY_WISHES = [
  {
    title: 'Endless Happiness',
    text: 'May every morning greet you with calm skies and a reason to smile.',
    icon: '☀️',
  },
  {
    title: 'Big Dreams Fulfilled',
    text: 'May everything you are working and hoping for bloom beautifully this year.',
    icon: '🌟',
  },
  {
    title: 'Warmth & Laughter',
    text: 'May you always be surrounded by people who appreciate and cherish you.',
    icon: '🩵',
  },
  {
    title: 'Peace & Health',
    text: 'Wishing you gentle days, restful nights, and strength in every step ahead.',
    icon: '🌸',
  },
]

export function Page7FavoritePerson() {
  const [activeWish, setActiveWish] = useState<number | null>(null)

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] p-6 sm:p-10 space-y-8 overflow-hidden">
      {/* Top Composition (matching Reference Slide 6: Binder-clipped Grid Memo + "My Favorite Person" + Bouquet) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Binder-clipped Grid Memo Card */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 14, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative max-w-md w-full pt-5"
          >
            {/* Backing layered paper */}
            <div className="absolute inset-x-3 top-7 bottom-0 rounded-xl bg-sky-100/80 border border-sky-200 rotate-2 pointer-events-none" />
            <WashiTape className="absolute top-3 left-6 -rotate-12 z-20" />
            <WashiTape className="absolute top-3 right-6 rotate-12 z-20" />

            {/* Binder Clip at top center */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-30">
              <BinderClip />
            </div>

            <div className="relative z-10 rounded-xl bg-grid-paper border-2 border-sky-200 p-6 sm:p-7 shadow-xl text-center space-y-3">
              <div className="absolute -bottom-4 -left-4">
                <CuteBunny size={46} />
              </div>

              <p className="font-hand text-2xl sm:text-3xl text-sky-700 font-bold">
                A Special Birthday Wish ✨
              </p>
              <p className="text-sm sm:text-base text-sky-900/85 leading-relaxed">
                Thank you for being someone who makes life feel lighter, kinder, and brighter. Every wish on this page is sent with heartfelt warmth just for you, Jay!
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: "My Favorite Person" + Dreamy Sky Floral Bouquet Illustration */}
        <div className="lg:col-span-6 flex flex-col items-center text-center space-y-3">
          <h2 className="font-script text-4xl sm:text-5xl text-sky-700">
            My Favorite Person
          </h2>

          {/* Cute Sky-Blue Bouquet SVG */}
          <motion.svg
            width="170"
            height="145"
            viewBox="0 0 180 150"
            className="drop-shadow-md cursor-pointer"
            whileHover={{ scale: 1.08, rotate: 3 }}
            onClick={(e) => {
              birthdayAudio.playSparkle()
              fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
            }}
            aria-hidden="true"
          >
            {/* Wrapping cone */}
            <polygon points="50,65 130,65 90,142" fill="#bae6fd" stroke="#ffffff" strokeWidth="3" />
            <polygon points="62,65 118,65 90,142" fill="#7dd3fc" opacity="0.7" />
            {/* Ribbon */}
            <circle cx="90" cy="102" r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            {/* Flowers */}
            {[
              { cx: 65, cy: 52, r: 16, c: '#ffffff' },
              { cx: 90, cy: 40, r: 18, c: '#e0f2fe' },
              { cx: 115, cy: 52, r: 16, c: '#ffffff' },
              { cx: 78, cy: 62, r: 14, c: '#bae6fd' },
              { cx: 102, cy: 62, r: 14, c: '#bae6fd' },
            ].map((f, i) => (
              <g key={i}>
                <circle cx={f.cx} cy={f.cy} r={f.r} fill={f.c} stroke="#7dd3fc" strokeWidth="2" />
                <circle cx={f.cx} cy={f.cy} r={4.5} fill="#fde047" />
              </g>
            ))}
          </motion.svg>
        </div>
      </div>

      {/* Interactive Birthday Wishes Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-center gap-2 text-sky-800">
          <Flower2 className="h-5 w-5 text-sky-500" />
          <h3 className="font-sticker text-lg">Birthday Wishes for Jay (Tap a card!)</h3>
          <Sparkles className="h-5 w-5 text-sky-400" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BIRTHDAY_WISHES.map((wish, idx) => {
            const isSelected = activeWish === idx
            return (
              <motion.button
                key={wish.title}
                type="button"
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  setActiveWish(idx)
                  birthdayAudio.playPop(620 + idx * 55)
                  fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
                }}
                className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-br from-sky-400 to-cyan-400 text-white border-white shadow-xl'
                    : 'bg-white/90 text-sky-900 border-sky-200 shadow-md hover:border-sky-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{wish.icon}</span>
                  <Heart
                    className={`h-4 w-4 ${
                      isSelected ? 'text-white fill-white' : 'text-sky-400 fill-sky-200'
                    }`}
                  />
                </div>
                <h4 className="font-sticker text-base font-bold mb-1">{wish.title}</h4>
                <p className={`text-xs leading-relaxed ${isSelected ? 'text-white/95' : 'text-sky-700/90'}`}>
                  {wish.text}
                </p>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
