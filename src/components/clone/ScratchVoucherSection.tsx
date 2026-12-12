import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { birthdayAudio } from '@/utils/sound'
import { fireSparkleBurst } from '@/utils/confetti'

interface ScratchVoucherSectionProps {
  onNext: () => void
}

export function ScratchVoucherSection({ onNext }: ScratchVoucherSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [dodgeCount, setDodgeCount] = useState(0)
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 })
  const [refusalOpen, setRefusalOpen] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const grad = ctx.createLinearGradient(0, 0, 360, 210)
    grad.addColorStop(0, '#7dd3fc')
    grad.addColorStop(0.5, '#38bdf8')
    grad.addColorStop(1, '#0284c7')

    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 360, 210)
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.textAlign = 'center'
    ctx.fillText('★ SCRATCH FOR YOUR REWARD ★', 180, 110)

    let drawing = false
    let clearedStrokes = 0

    const scratchAt = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      const scaleX = canvas.width / rect.width
      const scaleY = canvas.height / rect.height
      const x = (clientX - rect.left) * scaleX
      const y = (clientY - rect.top) * scaleY

      ctx.globalCompositeOperation = 'destination-out'
      ctx.beginPath()
      ctx.arc(x, y, 22, 0, Math.PI * 2)
      ctx.fill()

      clearedStrokes++
      if (clearedStrokes === 26) {
        birthdayAudio.playSparkle()
        fireSparkleBurst(0.5, 0.5)
        setIsUnlocked(true)
      } else if (clearedStrokes > 26) {
        setIsUnlocked(true)
      }
    }

    const onDown = (e: MouseEvent) => {
      drawing = true
      scratchAt(e.clientX, e.clientY)
    }
    const onMove = (e: MouseEvent) => {
      if (drawing) scratchAt(e.clientX, e.clientY)
    }
    const onUp = () => {
      drawing = false
    }
    const onTouchStart = (e: TouchEvent) => {
      drawing = true
      if (e.touches[0]) scratchAt(e.touches[0].clientX, e.touches[0].clientY)
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!drawing) return
      e.preventDefault()
      if (e.touches[0]) scratchAt(e.touches[0].clientX, e.touches[0].clientY)
    }

    canvas.addEventListener('mousedown', onDown)
    canvas.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    canvas.addEventListener('touchstart', onTouchStart, { passive: true })
    canvas.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onUp)

    return () => {
      canvas.removeEventListener('mousedown', onDown)
      canvas.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [])

  const handleDodge = () => {
    if (dodgeCount < 4) {
      birthdayAudio.playPop(460)
      setDodgeOffset({
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 80,
      })
      setDodgeCount((c) => c + 1)
    } else {
      setDodgeOffset({ x: 0, y: 0 })
    }
  }

  return (
    <section className="w-full max-w-[560px] mx-auto px-3 py-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-box p-6 sm:p-10 text-center"
      >
        <span className="date-badge mb-4">OFFICIAL NOTICE ⚠️</span>
        <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-sky-900">
          The Secret Scratch Voucher
        </h2>
        <p className="text-sky-700 text-sm mt-2">
          Scratch off the sky-blue foil to unlock your birthday reward!
        </p>

        {/* Scratch Card Container */}
        <div className="relative w-full max-w-[360px] h-[210px] mx-auto my-7 rounded-2xl overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white to-sky-100 flex flex-col items-center justify-center p-4 border-2 border-dashed border-sky-400 rounded-2xl">
            <h4 className="text-sky-700 text-xs sm:text-sm font-extrabold mb-1.5 leading-snug">
              🎉 YOU HAVE GOT A VOUCHER OF UNLIMITTED KISSES, CUDDLES, HUGGSSSS AND MY CHEEKS FOREVER
            </h4>
            <p className="text-sky-900 text-xs sm:text-sm leading-snug font-extrabold">
              AND YOU HAVE GOT WHOLE ME WITH YOU FOREVER AND I LOVE YOU SO MUCH 🩵💋
            </p>
          </div>
          <canvas
            ref={canvasRef}
            width={360}
            height={210}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
          />
        </div>

        {/* Action Buttons */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3.5 min-h-[72px] transition-opacity duration-300 ${
            isUnlocked ? 'opacity-100 pointer-events-auto' : 'opacity-35 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onMouseEnter={handleDodge}
            onClick={() => {
              birthdayAudio.playPop(300)
              setRefusalOpen(true)
            }}
            style={{ transform: `translate(${dodgeOffset.x}px, ${dodgeOffset.y}px)` }}
            className="rounded-full bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-800 border border-sky-300 px-5 py-3 text-xs sm:text-sm font-bold shadow transition-transform duration-150 cursor-pointer"
          >
            I Don&apos;t Want It 🙅‍♂️
          </button>

          <button
            type="button"
            onClick={() => {
              birthdayAudio.playPageTurn()
              onNext()
            }}
            className="btn-sky-shimmer px-6 py-3 text-xs sm:text-sm cursor-pointer"
          >
            Accept &amp; Continue (¬_¬)
          </button>
        </div>
      </motion.div>

      {/* Refusal Prank Modal */}
      <AnimatePresence>
        {refusalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRefusalOpen(false)}
            className="fixed inset-0 z-50 bg-sky-950/65 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-box bg-white max-w-md w-full p-7 text-center border-2 border-sky-400 space-y-3"
            >
              <div className="text-5xl">😤 🩵</div>
              <h3 className="font-cinzel text-xl font-extrabold text-sky-800">
                ACTION PROHIBITED!
              </h3>
              <p className="text-sky-900 text-sm font-bold">
                Nice try Jay, system error 404: &ldquo;NO&rdquo; option not found!
              </p>
              <div className="rounded-xl bg-sky-50 border border-dashed border-sky-400 p-3.5 text-xs text-sky-800 leading-relaxed">
                <strong>Terms &amp; Conditions:</strong>
                <br />
                No refunds, no returns, and strictly no excuses accepted on your birthday (13th December)! 📜🚫
              </div>
              <button
                type="button"
                onClick={() => setRefusalOpen(false)}
                className="btn-sky-shimmer px-7 py-2.5 text-sm cursor-pointer mt-2"
              >
                Go Back 🥺
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
