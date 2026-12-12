import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { birthdayAudio } from '@/utils/sound'
import { fireSparkleBurst } from '@/utils/confetti'

/** Glowing Dreamy Sky-Blue Butterfly (inspired by Reference Slides 1 & 7) */
export function GlowingButterfly({
  className = '',
  size = 76,
}: {
  className?: string
  size?: number
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`animate-pulse-glow pointer-events-auto cursor-pointer select-none ${className}`}
      whileHover={{ scale: 1.18, rotate: 8 }}
      whileTap={{ scale: 0.92 }}
      animate={{ y: [0, -7, 0], rotate: [-4, 4, -4] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      onClick={(e) => {
        birthdayAudio.playSparkle()
        fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wingSky" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="50%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      {/* Left upper wing */}
      <motion.path
        d="M48 48 C30 16, 6 20, 12 44 C15 56, 33 56, 48 52 Z"
        fill="url(#wingSky)"
        stroke="#ffffff"
        strokeWidth="2.5"
        animate={{ scaleX: [1, 0.85, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '48px 50px' }}
      />
      {/* Left lower wing */}
      <motion.path
        d="M48 52 C32 54, 18 68, 25 80 C32 90, 44 74, 48 56 Z"
        fill="#bae6fd"
        stroke="#ffffff"
        strokeWidth="2.2"
        animate={{ scaleX: [1, 0.85, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '48px 52px' }}
      />
      {/* Right upper wing */}
      <motion.path
        d="M52 48 C70 16, 94 20, 88 44 C85 56, 67 56, 52 52 Z"
        fill="url(#wingSky)"
        stroke="#ffffff"
        strokeWidth="2.5"
        animate={{ scaleX: [1, 0.85, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '52px 50px' }}
      />
      {/* Right lower wing */}
      <motion.path
        d="M52 52 C68 54, 82 68, 75 80 C68 90, 56 74, 52 56 Z"
        fill="#bae6fd"
        stroke="#ffffff"
        strokeWidth="2.2"
        animate={{ scaleX: [1, 0.85, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '52px 52px' }}
      />
      {/* Wing sparkles */}
      <circle cx="27" cy="38" r="3" fill="#ffffff" opacity="0.9" />
      <circle cx="73" cy="38" r="3" fill="#ffffff" opacity="0.9" />
      <circle cx="33" cy="70" r="2" fill="#ffffff" opacity="0.85" />
      <circle cx="67" cy="70" r="2" fill="#ffffff" opacity="0.85" />
      {/* Body & antennae */}
      <rect x="47.5" y="34" width="5" height="32" rx="2.5" fill="#0284c7" />
      <path d="M49 35 Q43 23 37 22" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      <path d="M51 35 Q57 23 63 22" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
      <circle cx="37" cy="22" r="2" fill="#7dd3fc" />
      <circle cx="63" cy="22" r="2" fill="#7dd3fc" />
    </motion.svg>
  )
}

/** Cute Little Bunny Charm (from Reference Slide 4 polaroid corners) */
export function CuteBunny({ className = '', size = 48 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`select-none ${className}`}
      whileHover={{ y: -4, rotate: [-5, 5, 0] }}
      transition={{ duration: 0.35 }}
      aria-hidden="true"
    >
      {/* Ears */}
      <ellipse cx="23" cy="18" rx="6" ry="14" transform="rotate(-10 23 18)" fill="#ffffff" stroke="#7dd3fc" strokeWidth="2" />
      <ellipse cx="41" cy="18" rx="6" ry="14" transform="rotate(10 41 18)" fill="#ffffff" stroke="#7dd3fc" strokeWidth="2" />
      <ellipse cx="23" cy="19" rx="3" ry="9" transform="rotate(-10 23 19)" fill="#bae6fd" />
      <ellipse cx="41" cy="19" rx="3" ry="9" transform="rotate(10 41 19)" fill="#bae6fd" />
      {/* Head */}
      <ellipse cx="32" cy="40" rx="18" ry="15" fill="#ffffff" stroke="#7dd3fc" strokeWidth="2" />
      {/* Eyes */}
      <circle cx="25" cy="38" r="2.3" fill="#0c4a6e" />
      <circle cx="39" cy="38" r="2.3" fill="#0c4a6e" />
      <circle cx="24.3" cy="37.2" r="0.8" fill="#ffffff" />
      <circle cx="38.3" cy="37.2" r="0.8" fill="#ffffff" />
      {/* Cheeks */}
      <ellipse cx="20" cy="43" rx="3.4" ry="2" fill="#fbcfe8" />
      <ellipse cx="44" cy="43" rx="3.4" ry="2" fill="#fbcfe8" />
      {/* Nose & smile */}
      <path d="M30 41 L34 41 L32 43.5 Z" fill="#f472b6" />
      <path d="M29 45 Q32 47.5 35 45" stroke="#0c4a6e" strokeWidth="1.6" strokeLinecap="round" />
    </motion.svg>
  )
}

/** Pastel Sky-Blue Satin Ribbon Bow (from Reference Slides 1, 4, 7, 8) */
export function SkyRibbonBow({ className = '', size = 54 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 80 58"
      fill="none"
      className={`select-none drop-shadow-sm ${className}`}
      whileHover={{ scale: 1.12, rotate: -6 }}
      aria-hidden="true"
    >
      {/* Ribbon tails */}
      <path d="M36 28 L20 53 L31 48 L38 32 Z" fill="#7dd3fc" stroke="#ffffff" strokeWidth="1.8" />
      <path d="M44 28 L60 53 L49 48 L42 32 Z" fill="#7dd3fc" stroke="#ffffff" strokeWidth="1.8" />
      {/* Left loop */}
      <path d="M36 25 C16 6, 4 14, 10 29 C14 38, 28 34, 36 28 Z" fill="#bae6fd" stroke="#ffffff" strokeWidth="2" />
      {/* Right loop */}
      <path d="M44 25 C64 6, 76 14, 70 29 C66 38, 52 34, 44 28 Z" fill="#bae6fd" stroke="#ffffff" strokeWidth="2" />
      {/* Center knot */}
      <rect x="34" y="20" width="12" height="12" rx="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
    </motion.svg>
  )
}

/** Cute Cherry Decoration (from Prompt Aesthetic) */
export function CuteCherries({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      className={`select-none ${className}`}
      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.12 }}
      aria-hidden="true"
    >
      <path d="M30 12 Q24 25 18 36" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 12 Q38 24 42 38" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 12 Q42 8 46 15 Q38 19 30 12 Z" fill="#7dd3fc" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx="18" cy="40" r="10" fill="#fb7185" stroke="#ffffff" strokeWidth="2" />
      <circle cx="41" cy="42" r="10" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
      <ellipse cx="15" cy="36" rx="2.5" ry="1.4" transform="rotate(-30 15 36)" fill="#ffffff" opacity="0.85" />
      <ellipse cx="38" cy="38" rx="2.5" ry="1.4" transform="rotate(-30 38 38)" fill="#ffffff" opacity="0.85" />
    </motion.svg>
  )
}

/** Magazine Cut-Out Sticker Word (like "HAPPY BIRTHDAY" and "MEMORIES" in Reference Slides 1, 4, 8) */
export function CutoutWord({
  word,
  sizeClass = 'text-2xl sm:text-4xl',
  className = '',
}: {
  word: string
  sizeClass?: string
  className?: string
}) {
  const palette = [
    { bg: 'bg-sky-400', text: 'text-white', rot: -4 },
    { bg: 'bg-white', text: 'text-sky-600', rot: 3 },
    { bg: 'bg-cyan-300', text: 'text-sky-950', rot: -2 },
    { bg: 'bg-sky-200', text: 'text-sky-800', rot: 4 },
    { bg: 'bg-indigo-200', text: 'text-sky-900', rot: -3 },
    { bg: 'bg-sky-500', text: 'text-white', rot: 2 },
  ]

  return (
    <div className={`inline-flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 ${className}`}>
      {word.split('').map((ch, idx) => {
        if (ch === ' ') {
          return <span key={idx} className="w-2 sm:w-4" />
        }
        const style = palette[idx % palette.length]
        return (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 12, rotate: style.rot * 2 }}
            animate={{ opacity: 1, y: 0, rotate: style.rot }}
            transition={{ delay: idx * 0.035, type: 'spring', stiffness: 280, damping: 16 }}
            whileHover={{ scale: 1.22, rotate: 0, y: -5 }}
            onClick={() => birthdayAudio.playPop(520 + idx * 32)}
            className={`font-sticker inline-flex items-center justify-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg border-2 border-white shadow-md cursor-pointer select-none font-bold tracking-wide ${style.bg} ${style.text} ${sizeClass}`}
          >
            {ch}
          </motion.span>
        )
      })}
    </div>
  )
}

/** Ripped Lace / Floral Bottom Border (inspired by Reference Slides 1 & 8) */
export function RippedLaceBorder() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden h-8 sm:h-10 z-10">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <path
          d="M0,60 L0,26 Q30,4 60,26 Q90,48 120,24 Q150,4 180,26 Q210,48 240,24 Q270,4 300,26 Q330,48 360,24 Q390,4 420,26 Q450,48 480,24 Q510,4 540,26 Q570,48 600,24 Q630,4 660,26 Q690,48 720,24 Q750,4 780,26 Q810,48 840,24 Q870,4 900,26 Q930,48 960,24 Q990,4 1020,26 Q1050,48 1080,24 Q1110,4 1140,26 Q1170,48 1200,24 L1200,60 Z"
          fill="#ffffff"
          opacity="0.92"
        />
        <path
          d="M0,26 Q30,4 60,26 Q90,48 120,24 Q150,4 180,26 Q210,48 240,24 Q270,4 300,26 Q330,48 360,24 Q390,4 420,26 Q450,48 480,24 Q510,4 540,26 Q570,48 600,24 Q630,4 660,26 Q690,48 720,24 Q750,4 780,26 Q810,48 840,24 Q870,4 900,26 Q930,48 960,24 Q990,4 1020,26 Q1050,48 1080,24 Q1110,4 1140,26 Q1170,48 1200,24"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
      </svg>
    </div>
  )
}

/** Washi Tape Strip */
export function WashiTape({ className = '' }: { className?: string }) {
  return (
    <div
      className={`washi-tape h-5 w-20 rounded-sm border-x-2 border-dotted border-white/80 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  )
}

/** Metallic Binder Clip (from Reference Slide 6) */
export function BinderClip({ className = '' }: { className?: string }) {
  return (
    <svg
      width="46"
      height="40"
      viewBox="0 0 46 40"
      fill="none"
      className={`pointer-events-none drop-shadow ${className}`}
      aria-hidden="true"
    >
      <path d="M16 14 C14 4, 32 4, 30 14" stroke="#94a3b8" strokeWidth="2.6" fill="none" />
      <path d="M19 14 C18 7, 28 7, 27 14" stroke="#cbd5e1" strokeWidth="2" fill="none" />
      <rect x="8" y="14" width="30" height="18" rx="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
      <circle cx="15" cy="23" r="2" fill="#e0f2fe" />
      <circle cx="31" cy="23" r="2" fill="#e0f2fe" />
    </svg>
  )
}

interface FloatingToken {
  id: number
  left: string
  top: string
  symbol: string
  delay: number
  duration: number
  depth: number
  size: string
}

const TOKENS: FloatingToken[] = [
  { id: 1, left: '5%', top: '12%', symbol: '☁️', delay: 0, duration: 7, depth: 18, size: 'text-3xl' },
  { id: 2, left: '91%', top: '14%', symbol: '✨', delay: 0.6, duration: 5.5, depth: 26, size: 'text-2xl' },
  { id: 3, left: '8%', top: '55%', symbol: '🩵', delay: 1.1, duration: 6.2, depth: 22, size: 'text-2xl' },
  { id: 4, left: '93%', top: '48%', symbol: '🌸', delay: 0.4, duration: 6.8, depth: 20, size: 'text-2xl' },
  { id: 5, left: '14%', top: '82%', symbol: '⭐', delay: 1.5, duration: 5.8, depth: 24, size: 'text-xl' },
  { id: 6, left: '86%', top: '80%', symbol: '☁️', delay: 0.9, duration: 7.4, depth: 16, size: 'text-3xl' },
  { id: 7, left: '48%', top: '6%', symbol: '🎀', delay: 1.8, duration: 6.4, depth: 14, size: 'text-xl' },
  { id: 8, left: '76%', top: '26%', symbol: '🦋', delay: 0.3, duration: 5.9, depth: 28, size: 'text-2xl' },
  { id: 9, left: '22%', top: '25%', symbol: '🫧', delay: 1.2, duration: 6.1, depth: 20, size: 'text-2xl' },
]

/** Cursor-reactive floating background charms that respond to mouse & clicks */
export function InteractiveFloatingLayer() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 18 })
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 18 })
  const [coords, setCoords] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      mouseX.set(nx)
      mouseY.set(ny)
      setCoords({ x: nx, y: ny })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  // keep smoothX/smoothY subscribed quietly
  void smoothX
  void smoothY

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft ambient sky-blue clouds glow */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-200/50 blur-3xl transition-transform duration-700"
        style={{ transform: `translate(${coords.x * -18}px, ${coords.y * -18}px)` }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-cyan-200/45 blur-3xl transition-transform duration-700"
        style={{ transform: `translate(${coords.x * 20}px, ${coords.y * 20}px)` }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-white/40 blur-3xl"
      />

      {TOKENS.map((t) => (
        <motion.button
          key={t.id}
          type="button"
          aria-label="Floating decoration"
          style={{
            left: t.left,
            top: t.top,
            transform: `translate(${coords.x * t.depth}px, ${coords.y * t.depth}px)`,
          }}
          animate={{
            y: [0, -14, 0],
            rotate: [-6, 6, -6],
          }}
          transition={{
            duration: t.duration,
            repeat: Infinity,
            delay: t.delay,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.45, rotate: 18 }}
          whileTap={{ scale: 0.7 }}
          onClick={(e) => {
            birthdayAudio.playPop(720 + t.id * 40)
            fireSparkleBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight)
          }}
          className={`fixed pointer-events-auto cursor-pointer select-none opacity-80 hover:opacity-100 transition-transform duration-300 ${t.size}`}
        >
          {t.symbol}
        </motion.button>
      ))}
    </div>
  )
}
