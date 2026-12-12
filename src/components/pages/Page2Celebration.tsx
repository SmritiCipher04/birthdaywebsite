import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Sparkles, RotateCcw, CalendarHeart, ArrowLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WashiTape, SkyRibbonBow, ScatteredStars, TornPaperCorners } from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'
import { fireGrandCelebration, fireSparkleBurst } from '@/utils/confetti'

const CANDLE_POSITIONS = [62, 92, 122, 152, 182]

interface Page2CelebrationProps {
  onBackToHub?: () => void
  onNext?: () => void
}

export function Page2Celebration({ onBackToHub, onNext }: Page2CelebrationProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true])
  const [wishMade, setWishMade] = useState(false)
  const [calendarFlipped, setCalendarFlipped] = useState(false)

  const allBlownOut = litCandles.every((c) => !c)

  const now = new Date()
  const monthName = now.toLocaleString('en-US', { month: 'long' })
  const dayNum = now.getDate()

  const blowOutSingle = (idx: number) => {
    if (!litCandles[idx]) return
    birthdayAudio.playCandleBlow()
    const next = litCandles.map((v, i) => (i === idx ? false : v))
    setLitCandles(next)
    if (next.every((c) => !c)) {
      setWishMade(true)
      fireGrandCelebration()
    }
  }

  const blowOutAll = () => {
    birthdayAudio.playCandleBlow()
    setLitCandles([false, false, false, false, false])
    setWishMade(true)
    fireGrandCelebration()
  }

  const relightAll = () => {
    birthdayAudio.playSparkle()
    setLitCandles([true, true, true, true, true])
    setWishMade(false)
  }

  return (
    <div className="relative min-h-screen w-full bg-sky-stripes p-6 sm:p-10 overflow-hidden flex flex-col justify-between">
      <ScatteredStars />
      <TornPaperCorners />

      {/* Floating Interactive Sky Balloons */}
      <div className="flex justify-between items-start relative z-10 md:pl-8">
        <div className="flex gap-2">
          {['🎈', '🩵', '🎈'].map((b, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={(e) => {
                birthdayAudio.playPop(580 + i * 70)
                fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
              }}
              animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 3 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.7 }}
              className="text-2xl sm:text-3xl cursor-pointer select-none"
              aria-label="Floating balloon"
            >
              {b}
            </motion.button>
          ))}
        </div>
        <SkyRibbonBow size={46} />
      </div>

      {/* Heading */}
      <div className="text-center space-y-2 relative z-10 md:pl-6 mt-2">
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-script text-5xl sm:text-6xl text-sky-700 drop-shadow-sm"
        >
          Happy Birthday Jay!
        </motion.h1>
        <p className="text-sm sm:text-base text-sky-700/80 font-medium">
          Tap the candles or click the button below to make a birthday wish ✨
        </p>
      </div>

      {/* Main Content Grid (Scalloped Note + Cake + Desk Calendar from Reference Slide 3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-4 relative z-10 md:pl-8">
        {/* Scalloped Postage Card */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="lg:col-span-5 relative"
        >
          <WashiTape className="mx-auto -mb-2.5 rotate-2 relative z-10" />
          <div className="stamp-scallop p-5 sm:p-6 text-center space-y-3 bg-white">
            <p className="font-hand text-2xl sm:text-3xl text-sky-700 font-bold">
              Today is all about you!
            </p>
            <p className="text-sm sm:text-base text-sky-900/85 leading-relaxed">
              May your day be filled with gentle sunshine, genuine laughter, warm hugs, and every single good thing your heart is wishing for. You deserve the brightest year ahead, Jay! 🩵
            </p>
            <AnimatePresence>
              {wishMade && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl bg-sky-100/90 border border-sky-200 px-3 py-2 text-xs sm:text-sm font-bold text-sky-800"
                >
                  🌟 Wish sent to the sky! May every dream come true, Jay!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Interactive Birthday Cake with Animated Candles */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-3">
          <motion.svg
            width="244"
            height="215"
            viewBox="0 0 244 215"
            className="drop-shadow-lg select-none"
            whileHover={{ scale: 1.03 }}
          >
            {/* Cake Plate */}
            <ellipse cx="122" cy="192" rx="98" ry="14" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
            {/* Bottom Cake Tier */}
            <rect x="44" y="132" width="156" height="56" rx="14" fill="#bae6fd" stroke="#ffffff" strokeWidth="3" />
            <path
              d="M44 146 Q64 160 84 146 Q104 160 124 146 Q144 160 164 146 Q184 160 200 146 L200 136 Q180 128 44 136 Z"
              fill="#ffffff"
            />
            {/* Top Cake Tier */}
            <rect x="66" y="88" width="112" height="48" rx="12" fill="#7dd3fc" stroke="#ffffff" strokeWidth="3" />
            <path
              d="M66 102 Q82 115 98 102 Q114 115 130 102 Q146 115 162 102 Q172 110 178 102 L178 92 Q122 84 66 92 Z"
              fill="#ffffff"
            />
            {/* Cute berries/sprinkles on cake */}
            <circle cx="88" cy="166" r="4.5" fill="#fb7185" />
            <circle cx="122" cy="170" r="4.5" fill="#38bdf8" />
            <circle cx="156" cy="166" r="4.5" fill="#fbbf24" />
            <circle cx="102" cy="120" r="3.5" fill="#ffffff" />
            <circle cx="142" cy="120" r="3.5" fill="#ffffff" />

            {/* 5 Interactive Candles */}
            {CANDLE_POSITIONS.map((cx, idx) => {
              const isLit = litCandles[idx]
              return (
                <g
                  key={idx}
                  onClick={() => blowOutSingle(idx)}
                  className="cursor-pointer"
                >
                  <rect
                    x={cx - 4.5}
                    y="52"
                    width="9"
                    height="38"
                    rx="4"
                    fill={idx % 2 === 0 ? '#ffffff' : '#e0f2fe'}
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                  />
                  {/* Candle stripe */}
                  <line x1={cx - 4} y1="64" x2={cx + 4} y2="69" stroke="#7dd3fc" strokeWidth="2" />
                  <line x1={cx - 4} y1="76" x2={cx + 4} y2="81" stroke="#7dd3fc" strokeWidth="2" />
                  {/* Wick */}
                  <line x1={cx} y1="47" x2={cx} y2="52" stroke="#0c4a6e" strokeWidth="1.8" />

                  {isLit ? (
                    <g className="animate-flame">
                      <ellipse cx={cx} cy="37" rx="6.5" ry="11" fill="#fde047" opacity="0.9" />
                      <ellipse cx={cx} cy="39" rx="3.5" ry="6.5" fill="#fb923c" />
                    </g>
                  ) : (
                    <g className="animate-smoke">
                      <circle cx={cx} cy="40" r="3.5" fill="#cbd5e1" opacity="0.7" />
                      <circle cx={cx + 3} cy="32" r="4.5" fill="#e2e8f0" opacity="0.55" />
                    </g>
                  )}
                </g>
              )
            })}
          </motion.svg>

          <div className="flex items-center gap-2">
            {!allBlownOut ? (
              <Button type="button" onClick={blowOutAll}>
                <Flame className="h-4 w-4" />
                Blow Out the Candles 🕯️
              </Button>
            ) : (
              <Button type="button" variant="outline" onClick={relightAll}>
                <RotateCcw className="h-4 w-4" />
                Relight Candles ✨
              </Button>
            )}
          </div>
        </div>

        {/* Interactive Desk Calendar Widget (from Reference Slide 3 bottom-right) */}
        <div className="lg:col-span-3 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, rotate: 2 }}
            whileTap={{ scale: 0.94, rotate: -3 }}
            onClick={(e) => {
              setCalendarFlipped((v) => !v)
              birthdayAudio.playSparkle()
              fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
            }}
            className="w-40 rounded-2xl bg-white border-2 border-sky-200 shadow-xl overflow-hidden text-center cursor-pointer select-none"
          >
            {/* Spiral binding */}
            <div className="bg-sky-400 text-white py-2 px-3 flex items-center justify-center gap-1.5">
              <CalendarHeart className="h-4 w-4" />
              <span className="font-sticker text-xs uppercase tracking-wider">{monthName}</span>
            </div>
            <div className="p-4 bg-dots-sky space-y-1">
              <div className="font-sticker text-4xl font-bold text-sky-600">{dayNum}</div>
              <div className="font-hand text-lg text-sky-800 font-bold">
                {calendarFlipped ? 'Best Day Ever! 🩵' : "Jay's Birthday 🎂"}
              </div>
              <div className="flex justify-center gap-1 text-xs text-sky-500">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Tap me</span>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {(onBackToHub || onNext) && (
        <div className="relative z-10 flex items-center justify-between pt-4 max-w-4xl w-full mx-auto">
          {onBackToHub ? (
            <button
              type="button"
              onClick={onBackToHub}
              className="inline-flex items-center gap-1 rounded-full bg-white/90 px-4 py-1.5 font-hand text-xl text-sky-700 font-bold border border-sky-200 shadow-sm hover:bg-sky-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Items
            </button>
          ) : (
            <span />
          )}
          {onNext && (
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
          )}
        </div>
      )}
    </div>
  )
}
