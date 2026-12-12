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

/** Scattered Tiny Pastel Stars (matching Screenshot 1 & 2 backgrounds) */
const MINI_STARS = [
  { x: '6%', y: '10%', color: '#fbbf24', size: 16, rot: 12 },
  { x: '16%', y: '18%', color: '#38bdf8', size: 14, rot: -18 },
  { x: '10%', y: '78%', color: '#0284c7', size: 18, rot: 22 },
  { x: '24%', y: '88%', color: '#facc15', size: 15, rot: -8 },
  { x: '44%', y: '12%', color: '#7dd3fc', size: 16, rot: 15 },
  { x: '46%', y: '62%', color: '#0ea5e9', size: 17, rot: -12 },
  { x: '88%', y: '16%', color: '#fb7185', size: 15, rot: 20 },
  { x: '92%', y: '74%', color: '#facc15', size: 16, rot: -15 },
  { x: '62%', y: '86%', color: '#ffffff', size: 15, rot: 8 },
]

export function ScatteredStars() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {MINI_STARS.map((s, idx) => (
        <motion.svg
          key={idx}
          width={s.size}
          height={s.size}
          viewBox="0 0 24 24"
          style={{ left: s.x, top: s.y, rotate: s.rot }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.8 + (idx % 3) * 0.7, repeat: Infinity, delay: idx * 0.25 }}
          className="absolute"
        >
          <polygon
            points="12,2 15,9 22,9.5 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9.5 9,9"
            fill={s.color}
          />
        </motion.svg>
      ))}
    </div>
  )
}

/** Torn Sky-Blue Crumpled Paper Corners (matching Slides 6–15 in Screenshot 2) */
export function TornPaperCorners() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      <div
        className="absolute -top-6 -left-6 w-36 sm:w-48 h-28 sm:h-36 bg-crumpled-sky opacity-90 shadow-md"
        style={{ clipPath: 'polygon(0 0, 100% 0, 72% 48%, 38% 72%, 0 100%)' }}
      />
      <div
        className="absolute -bottom-6 -right-6 w-40 sm:w-56 h-28 sm:h-36 bg-crumpled-sky opacity-90 shadow-md"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%, 35% 65%, 68% 35%)' }}
      />
    </div>
  )
}

/** 16-Petal Scalloped Circular Frame (matching Screenshot 1 left frame!) */
export function ScallopedCircleFrame({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const petals = Array.from({ length: 16 })
  return (
    <div className={`relative inline-flex items-center justify-center p-5 ${className}`}>
      {/* Scalloped Petals Ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {petals.map((_, i) => (
          <div
            key={i}
            style={{ transform: `rotate(${i * 22.5}deg) translateY(-43%)` }}
            className="absolute w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-sky-300 border-2 border-white/80 shadow-sm"
          />
        ))}
        <div className="absolute inset-4 rounded-full bg-sky-300 shadow-inner" />
      </div>
      {/* Inner Circular Canvas */}
      <div className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-sky-50 via-white to-cyan-50 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center">
        {children}
      </div>
    </div>
  )
}

/** Cute Puppy Holding Bouquet of Flowers + Bird + Record Player + Easel (Screenshot 1 Scene!) */
export function CutePuppyWithFlowers({ size = 215 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.06 }}
      className="select-none cursor-pointer"
      aria-hidden="true"
    >
      {/* Sky wash & soft grassy hill */}
      <circle cx="110" cy="110" r="106" fill="#eff8ff" />
      <ellipse cx="110" cy="182" rx="95" ry="34" fill="#bae6fd" opacity="0.65" />

      {/* Left Mini Stool + Record Player + Headphones */}
      <g opacity="0.9">
        <line x1="28" y1="158" x2="24" y2="182" stroke="#64748b" strokeWidth="2.5" />
        <line x1="56" y1="158" x2="60" y2="182" stroke="#64748b" strokeWidth="2.5" />
        <rect x="22" y="150" width="40" height="8" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        <rect x="26" y="136" width="32" height="14" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
        <ellipse cx="42" cy="136" rx="12" ry="3" fill="#334155" />
        {/* Tiny Headphones */}
        <path d="M29 135 C29 121, 49 121, 49 135" stroke="#0284c7" strokeWidth="2.2" fill="none" />
        <circle cx="29" cy="136" r="3.5" fill="#fb7185" />
        <circle cx="49" cy="136" r="3.5" fill="#fb7185" />
      </g>

      {/* Right Flower Canvas Easel */}
      <g opacity="0.92">
        <line x1="164" y1="138" x2="152" y2="184" stroke="#94a3b8" strokeWidth="2.6" />
        <line x1="186" y1="138" x2="196" y2="184" stroke="#94a3b8" strokeWidth="2.6" />
        <rect x="148" y="88" width="44" height="52" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
        <circle cx="170" cy="112" r="7" fill="#fbcfe8" />
        <circle cx="161" cy="118" r="6" fill="#fde68a" />
        <circle cx="179" cy="118" r="6" fill="#bae6fd" />
        <circle cx="170" cy="112" r="2.5" fill="#fbbf24" />
      </g>

      {/* Cute Snoopy-Style Puppy Body */}
      <ellipse cx="116" cy="150" rx="28" ry="26" fill="#ffffff" stroke="#0f172a" strokeWidth="2.6" />
      {/* Puppy Feet */}
      <ellipse cx="96" cy="172" rx="13" ry="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
      <ellipse cx="126" cy="174" rx="13" ry="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
      {/* Collar */}
      <path d="M98 128 Q116 134 132 128" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />

      {/* Puppy Head */}
      <ellipse cx="110" cy="96" rx="34" ry="26" fill="#ffffff" stroke="#0f172a" strokeWidth="2.6" />
      {/* Big Floppy Ear */}
      <ellipse cx="138" cy="102" rx="11" ry="21" transform="rotate(-10 138 102)" fill="#0f172a" />
      {/* Cute Nose & Happy Smile */}
      <ellipse cx="77" cy="93" rx="6" ry="4.5" fill="#0f172a" />
      <circle cx="96" cy="88" r="3" fill="#0f172a" />
      <path d="M84 108 Q96 114 106 106" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />

      {/* Little Yellow Bird Perched on Head! */}
      <g transform="translate(106, 52)">
        <ellipse cx="12" cy="14" rx="9" ry="7" fill="#fde047" stroke="#0f172a" strokeWidth="1.8" />
        <polygon points="3,13 -3,15 3,17" fill="#fb923c" stroke="#0f172a" strokeWidth="1.2" />
        <circle cx="8" cy="12" r="1.4" fill="#0f172a" />
        <path d="M12 7 L10 2 M14 7 L16 2" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Big Bouquet of Pastel Flowers Held by Puppy */}
      <g transform="translate(46, 102)">
        <path d="M22 36 L44 58 L54 34 Z" fill="#bae6fd" stroke="#0f172a" strokeWidth="2" />
        <circle cx="24" cy="24" r="11" fill="#fbcfe8" stroke="#0f172a" strokeWidth="1.8" />
        <circle cx="40" cy="16" r="12" fill="#e0f2fe" stroke="#0f172a" strokeWidth="1.8" />
        <circle cx="52" cy="28" r="11" fill="#fde68a" stroke="#0f172a" strokeWidth="1.8" />
        <circle cx="34" cy="34" r="10" fill="#fbcfe8" stroke="#0f172a" strokeWidth="1.8" />
        <circle cx="24" cy="24" r="3.5" fill="#fde047" />
        <circle cx="40" cy="16" r="3.5" fill="#38bdf8" />
        <circle cx="52" cy="28" r="3.5" fill="#fb7185" />
        <circle cx="34" cy="34" r="3" fill="#fde047" />
      </g>
    </motion.svg>
  )
}

/** Confused Puppy with ? (Slide 6: WRONG PASSCODE!) */
export function ConfusedPuppy({ size = 160 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 2.2, repeat: Infinity }}
      aria-hidden="true"
    >
      {/* Question Mark */}
      <text x="64" y="42" fontSize="36" fontWeight="bold" fill="#ef4444" fontFamily="Fredoka, sans-serif">
        ?
      </text>
      {/* Head */}
      <ellipse cx="92" cy="100" rx="44" ry="36" fill="#ffffff" stroke="#0c4a6e" strokeWidth="3" />
      <ellipse cx="52" cy="96" rx="13" ry="26" transform="rotate(18 52 96)" fill="#0c4a6e" />
      <ellipse cx="132" cy="100" rx="12" ry="24" transform="rotate(-12 132 100)" fill="#7dd3fc" stroke="#0c4a6e" strokeWidth="2.5" />
      {/* Confused Eyes */}
      <circle cx="78" cy="96" r="4" fill="#0c4a6e" />
      <circle cx="106" cy="96" r="4" fill="#0c4a6e" />
      <path d="M72 86 L84 88" stroke="#0c4a6e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 88 L112 85" stroke="#0c4a6e" strokeWidth="2.5" strokeLinecap="round" />
      {/* Nose & Wavy Mouth */}
      <ellipse cx="92" cy="107" rx="5.5" ry="3.8" fill="#0c4a6e" />
      <path d="M84 118 Q92 114 100 118" stroke="#0c4a6e" strokeWidth="2.5" strokeLinecap="round" />
      {/* Paws thinking */}
      <ellipse cx="78" cy="144" rx="12" ry="10" fill="#ffffff" stroke="#0c4a6e" strokeWidth="2.5" />
      <ellipse cx="108" cy="144" rx="12" ry="10" fill="#ffffff" stroke="#0c4a6e" strokeWidth="2.5" />
    </motion.svg>
  )
}

/** Fluffy Grumpy Puppy (Slide 8: SERIOUSLY?!? how dare you hmph) */
export function GrumpyFluffyPuppy({ size = 165 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      animate={{ x: [-2, 2, -2] }}
      transition={{ duration: 0.45, repeat: Infinity }}
      aria-hidden="true"
    >
      {/* Fluffy cloud body */}
      <circle cx="90" cy="122" r="36" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
      <circle cx="90" cy="78" r="40" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
      {/* Ears */}
      <ellipse cx="52" cy="74" rx="13" ry="22" transform="rotate(15 52 74)" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2.5" />
      <ellipse cx="128" cy="74" rx="13" ry="22" transform="rotate(-15 128 74)" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2.5" />
      {/* Little anger puff */}
      <path d="M114 48 L120 42 M122 52 L128 48" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
      {/* Grumpy brows + cute eyes */}
      <path d="M68 68 L82 74" stroke="#0c4a6e" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M112 68 L98 74" stroke="#0c4a6e" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="76" cy="78" r="4" fill="#0c4a6e" />
      <circle cx="104" cy="78" r="4" fill="#0c4a6e" />
      {/* Nose & hmph pout */}
      <ellipse cx="90" cy="87" rx="4.5" ry="3.2" fill="#0c4a6e" />
      <path d="M84 96 Q90 92 96 96" stroke="#0c4a6e" strokeWidth="2.4" strokeLinecap="round" />
    </motion.svg>
  )
}

/** Happy Puppy inside Big Pastel Heart (Slide 9: That's a good boy 🌻) */
export function HappyHeartPuppy({ size = 180 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 190"
      fill="none"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      aria-hidden="true"
    >
      {/* Big Pastel Sky/Blush Heart */}
      <path
        d="M100 172 C40 132, 16 94, 24 58 C30 30, 64 22, 88 42 L100 54 L112 42 C136 22, 170 30, 176 58 C184 94, 160 132, 100 172 Z"
        fill="#bae6fd"
        stroke="#ffffff"
        strokeWidth="5"
      />
      {/* Happy Puppy Head */}
      <ellipse cx="100" cy="100" rx="38" ry="33" fill="#fffbeb" stroke="#0c4a6e" strokeWidth="2.5" />
      <ellipse cx="64" cy="88" rx="12" ry="22" transform="rotate(20 64 88)" fill="#7dd3fc" stroke="#0c4a6e" strokeWidth="2.2" />
      <ellipse cx="136" cy="88" rx="12" ry="22" transform="rotate(-20 136 88)" fill="#7dd3fc" stroke="#0c4a6e" strokeWidth="2.2" />
      <circle cx="86" cy="94" r="4" fill="#0c4a6e" />
      <circle cx="114" cy="94" r="4" fill="#0c4a6e" />
      <ellipse cx="100" cy="104" rx="5" ry="3.5" fill="#0c4a6e" />
      {/* Happy tongue */}
      <path d="M90 112 Q100 120 110 112" stroke="#0c4a6e" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="100" cy="121" rx="6" ry="8" fill="#fb7185" stroke="#0c4a6e" strokeWidth="1.8" />
    </motion.svg>
  )
}

