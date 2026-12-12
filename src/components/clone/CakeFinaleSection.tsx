import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { birthdayAudio } from '@/utils/sound'
import { fireGrandCelebration } from '@/utils/confetti'

interface CakeFinaleSectionProps {
  onRestart: () => void
}

export function CakeFinaleSection({ onRestart }: CakeFinaleSectionProps) {
  const [blownOut, setBlownOut] = useState(false)

  const snuffCandles = () => {
    if (blownOut) return
    setBlownOut(true)
    birthdayAudio.playCandleBlow()
    fireGrandCelebration()
  }

  const relight = () => {
    birthdayAudio.playSparkle()
    setBlownOut(false)
  }

  return (
    <section className="w-full max-w-[620px] mx-auto px-3 py-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-box p-6 sm:p-11 text-center space-y-5"
      >
        <span className="date-badge">🎂 CELEBRATION TIME • DEC 13 🎂</span>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-sky-900">
          Happy Birthday Jay 🎂
        </h2>
        <p className="text-sky-700 text-sm">
          Close your eyes, make a wish and tap the candles to blow them out... ✨
        </p>

        {/* Cloned Layered Cake + 3 Striped Candles + Golden Flames + Smoke Puffs */}
        <div
          onClick={snuffCandles}
          className="relative w-[280px] h-[250px] mx-auto my-6 flex flex-col items-center justify-end cursor-pointer select-none"
        >
          {/* Candles Row */}
          <div className="absolute top-[18px] flex gap-6 z-10">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`relative w-[14px] rounded-t ${
                  idx === 1 ? 'h-[75px] -top-[10px]' : 'h-[65px]'
                }`}
                style={{
                  background:
                    'repeating-linear-gradient(45deg, #ffffff, #ffffff 6px, #38bdf8 6px, #38bdf8 12px)',
                }}
              >
                {/* Golden Flame */}
                <div
                  className={`absolute -top-6 left-1/2 w-[14px] h-[24px] rounded-[50%_50%_20%_20%] transition-all duration-500 ${
                    blownOut
                      ? 'opacity-0 -translate-x-1/2 scale-25 -translate-y-2.5'
                      : 'animate-golden-flame'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle at 50% 80%, #ffffff, #fde68a 50%, #38bdf8 95%)',
                    boxShadow: '0 0 18px #fde047, 0 0 30px #38bdf8',
                  }}
                />
                {/* Smoke Puff when blown out */}
                {blownOut && (
                  <div className="absolute -top-7 left-1/2 w-2.5 h-2.5 rounded-full bg-slate-300/75 animate-smoke-puff pointer-events-none" />
                )}
              </div>
            ))}
          </div>

          {/* Top Cake Layer */}
          <div
            className="w-[155px] h-[65px] rounded-t-2xl border-2 border-white/90 relative z-[3]"
            style={{ background: 'linear-gradient(180deg, #bae6fd 0%, #38bdf8 100%)' }}
          />
          {/* Bottom Cake Layer */}
          <div
            className="w-[220px] h-[75px] rounded-t-2xl border-2 border-white/90 relative z-[2]"
            style={{ background: 'linear-gradient(180deg, #7dd3fc 0%, #0284c7 100%)' }}
          />
          {/* Base Plate */}
          <div
            className="w-[260px] h-[14px] rounded-xl relative z-[1]"
            style={{
              background:
                'linear-gradient(to right, #bae6fd, #ffffff, #7dd3fc, #ffffff, #bae6fd)',
            }}
          />
        </div>

        <p className="text-base sm:text-lg font-bold text-sky-800 min-h-[28px]">
          {blownOut ? '✨ Wish Sent to the Sky! Happy Birthday Jay! 🩵✨' : ''}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {!blownOut ? (
            <button
              type="button"
              onClick={snuffCandles}
              className="btn-sky-shimmer px-8 py-3.5 text-sm sm:text-base cursor-pointer"
            >
              Blow Out Candles 🕯️
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={relight}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3 text-sm font-bold text-sky-700 border border-sky-300 shadow hover:bg-sky-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Relight Candles
              </button>
              <button
                type="button"
                onClick={() => {
                  birthdayAudio.playPageTurn()
                  onRestart()
                }}
                className="btn-sky-shimmer px-7 py-3 text-sm cursor-pointer"
              >
                Replay From Celebration 🎉
              </button>
            </>
          )}
        </div>
      </motion.div>
    </section>
  )
}
