import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ScatteredStars,
  TornPaperCorners,
  CutePuppyWithFlowers,
  GrumpyFluffyPuppy,
  HappyHeartPuppy,
} from '@/components/ScrapbookDecorations'
import { birthdayAudio } from '@/utils/sound'
import { fireSkyConfetti } from '@/utils/confetti'

interface IntroPuppyFlowProps {
  onContinue: () => void
}

export function IntroPuppyFlow({ onContinue }: IntroPuppyFlowProps) {
  const [subStep, setSubStep] = useState<'ask' | 'no' | 'yes'>('ask')

  return (
    <div className="relative min-h-[540px] sm:min-h-[600px] bg-sky-stripes overflow-hidden flex flex-col items-center justify-center p-6 sm:p-10 text-center">
      <ScatteredStars />
      <TornPaperCorners />

      <AnimatePresence mode="wait">
        {subStep === 'ask' && (
          <motion.div
            key="ask"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            className="relative z-10 flex flex-col items-center space-y-6 max-w-lg"
          >
            <h2 className="font-hand text-3xl sm:text-5xl text-sky-700 font-bold leading-snug">
              Hey ! I made something for you
              <br />
              do you wanna see it?
            </h2>

            <CutePuppyWithFlowers size={190} />

            <div className="flex items-center justify-center gap-5 pt-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  birthdayAudio.playSparkle()
                  fireSkyConfetti(0.6)
                  setSubStep('yes')
                }}
                className="rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-10 py-3 font-hand text-3xl text-white font-bold shadow-lg border-2 border-white cursor-pointer"
              >
                Yes
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 4 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  birthdayAudio.playPop(300)
                  setSubStep('no')
                }}
                className="rounded-full bg-sky-200 px-10 py-3 font-hand text-3xl text-sky-800 font-bold shadow-md border-2 border-white cursor-pointer hover:bg-sky-300"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        )}

        {subStep === 'no' && (
          <motion.div
            key="no"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 flex flex-col items-center space-y-6 max-w-lg"
          >
            <motion.h2
              animate={{ rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="font-hand text-3xl sm:text-5xl text-sky-700 font-bold"
            >
              SERIOUSLY?!? how dare you hmph
            </motion.h2>

            <GrumpyFluffyPuppy size={185} />

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => {
                birthdayAudio.playPop(560)
                setSubStep('ask')
              }}
              className="rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-9 py-2.5 font-hand text-2xl sm:text-3xl text-white font-bold shadow-lg border-2 border-white cursor-pointer"
            >
              Go back
            </motion.button>
          </motion.div>
        )}

        {subStep === 'yes' && (
          <motion.div
            key="yes"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10 flex flex-col items-center space-y-5 max-w-lg"
          >
            <HappyHeartPuppy size={200} />

            <p className="font-hand text-3xl sm:text-4xl text-sky-700 font-bold">
              That&apos;s a good boy 🌻
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                birthdayAudio.playSparkle()
                onContinue()
              }}
              className="rounded-full bg-gradient-to-r from-sky-400 to-cyan-500 px-10 py-3 font-hand text-3xl text-white font-bold shadow-xl border-2 border-white cursor-pointer"
            >
              Click
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
