import { useEffect, useRef } from 'react'

/** Twinkling Stars Canvas (cloned from reference #stars-canvas, rethemed in sky blue) */
export function StarsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let stars: Array<{ x: number; y: number; radius: number; alpha: number; speed: number }> = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      stars = Array.from({ length: 95 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.1 + 0.4,
        alpha: Math.random(),
        speed: 0.005 + Math.random() * 0.015,
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of stars) {
        s.alpha += s.speed
        if (s.alpha > 1 || s.alpha < 0) s.speed = -s.speed
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(14, 165, 233, ${Math.abs(s.alpha)})`
        ctx.fill()
      }
      animId = requestAnimationFrame(render)
    }

    render()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}

/** Cursor Magic Sparkles (cloned from reference pointermove sparkle effect) */
export function CursorSparkles() {
  useEffect(() => {
    let lastTime = 0
    const symbols = ['✨', '🩵', '⭐', '❄️']

    const onMove = (e: PointerEvent) => {
      const now = Date.now()
      if (now - lastTime < 55) return
      lastTime = now

      const el = document.createElement('div')
      el.className = 'magic-sparkle'
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)]
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
      el.style.setProperty('--dx', `${Math.random() * 40 - 20}px`)
      el.style.setProperty('--dy', `${Math.random() * -30 - 10}px`)
      document.body.appendChild(el)
      window.setTimeout(() => el.remove(), 800)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return null
}

/** Floating Background Cute Chubby Bears (cloned from reference .bg-cartoons-layer in sky blue) */
export function FloatingBearsLayer() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {/* Top-Left Chubby Bear */}
      <div className="absolute top-[4%] left-[2%] w-16 sm:w-24 opacity-45 animate-float-around drop-shadow-md">
        <svg viewBox="0 0 160 140">
          <circle cx="42" cy="38" r="20" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
          <circle cx="42" cy="38" r="11" fill="#bae6fd" />
          <circle cx="118" cy="38" r="20" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
          <circle cx="118" cy="38" r="11" fill="#bae6fd" />
          <ellipse cx="80" cy="76" rx="56" ry="48" fill="#ffffff" stroke="#7dd3fc" strokeWidth="4" />
          <g transform="translate(108, 18) rotate(15) scale(0.65)">
            <path d="M-15,-10 C-30,-25 -30,25 -15,10 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            <path d="M15,-10 C30,-25 30,25 15,10 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            <circle cx="0" cy="0" r="7" fill="#0284c7" />
          </g>
          <ellipse cx="48" cy="85" rx="10" ry="6" fill="#bae6fd" opacity="0.9" />
          <ellipse cx="112" cy="85" rx="10" ry="6" fill="#bae6fd" opacity="0.9" />
          <path d="M52,72 Q58,66 64,72" fill="none" stroke="#0c4a6e" strokeWidth="3" strokeLinecap="round" />
          <path d="M96,72 Q102,66 108,72" fill="none" stroke="#0c4a6e" strokeWidth="3" strokeLinecap="round" />
          <path d="M74,83 Q80,88 86,83" fill="none" stroke="#0c4a6e" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="45" cy="112" rx="14" ry="11" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
          <ellipse cx="115" cy="112" rx="14" ry="11" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
        </svg>
      </div>

      {/* Bottom-Right Chubby Bear Hugging a Heart */}
      <div
        className="absolute bottom-[5%] right-[3%] w-20 sm:w-28 opacity-45 animate-float-around drop-shadow-md"
        style={{ animationDelay: '-2s' }}
      >
        <svg viewBox="0 0 160 140">
          <circle cx="45" cy="40" r="18" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
          <circle cx="45" cy="40" r="10" fill="#bae6fd" />
          <circle cx="115" cy="40" r="18" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
          <circle cx="115" cy="40" r="10" fill="#bae6fd" />
          <ellipse cx="80" cy="74" rx="52" ry="44" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
          <ellipse cx="50" cy="82" rx="9" ry="5" fill="#bae6fd" opacity="0.9" />
          <ellipse cx="110" cy="82" rx="9" ry="5" fill="#bae6fd" opacity="0.9" />
          <circle cx="60" cy="70" r="4.5" fill="#0c4a6e" />
          <circle cx="100" cy="70" r="4.5" fill="#0c4a6e" />
          <path d="M75,80 Q80,84 85,80" fill="none" stroke="#0c4a6e" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M80,88 C80,88 62,70 50,85 C40,97 55,115 80,128 C105,115 120,97 110,85 C98,70 80,88 80,88 Z"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <ellipse cx="62" cy="100" rx="9" ry="7" fill="#ffffff" stroke="#7dd3fc" strokeWidth="2.5" />
          <ellipse cx="98" cy="100" rx="9" ry="7" fill="#ffffff" stroke="#7dd3fc" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Floating Corner Accents */}
      <div className="absolute top-[11%] right-[7%] text-3xl sm:text-4xl opacity-45 animate-float-around">
        ☁️
      </div>
      <div
        className="absolute bottom-[8%] left-[5%] text-3xl sm:text-4xl opacity-45 animate-float-around"
        style={{ animationDelay: '-1.5s' }}
      >
        ✨
      </div>
    </div>
  )
}

/** Interactive Chubby Bear Mascot for Portal Card */
export function ChubbyBearMascot({ onTap }: { onTap?: () => void }) {
  return (
    <div
      onClick={onTap}
      title="Hii Jay! 🐾"
      className="relative w-36 h-32 mx-auto -mt-2 mb-2 flex items-center justify-center cursor-pointer animate-bear-breathe group"
    >
      <span className="absolute top-2 left-1 text-lg animate-bounce">🩵</span>
      <span className="absolute top-1 right-1 text-lg animate-pulse">✨</span>

      <svg
        className="w-32 h-28 drop-shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform"
        viewBox="0 0 160 140"
      >
        <circle cx="42" cy="38" r="20" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
        <circle cx="42" cy="38" r="11" fill="#bae6fd" />
        <circle cx="118" cy="38" r="20" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3.5" />
        <circle cx="118" cy="38" r="11" fill="#bae6fd" />
        <ellipse cx="80" cy="76" rx="56" ry="48" fill="#ffffff" stroke="#7dd3fc" strokeWidth="4" />
        {/* Sky-blue bow */}
        <g transform="translate(108, 18) rotate(15) scale(0.65)">
          <path d="M-15,-10 C-30,-25 -30,25 -15,10 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
          <path d="M15,-10 C30,-25 30,25 15,10 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
          <circle cx="0" cy="0" r="7" fill="#0284c7" />
        </g>
        <ellipse cx="48" cy="85" rx="11" ry="6" fill="#bae6fd" opacity="0.85" />
        <ellipse cx="112" cy="85" rx="11" ry="6" fill="#bae6fd" opacity="0.85" />
        <g className="bear-eye">
          <circle cx="58" cy="72" r="5.5" fill="#0c4a6e" />
          <circle cx="56.5" cy="70" r="2" fill="#ffffff" />
        </g>
        <g className="bear-eye">
          <circle cx="102" cy="72" r="5.5" fill="#0c4a6e" />
          <circle cx="100.5" cy="70" r="2" fill="#ffffff" />
        </g>
        <ellipse cx="80" cy="77" rx="4.5" ry="3.5" fill="#0c4a6e" />
        <path d="M74,83 Q80,88 86,83" fill="none" stroke="#0c4a6e" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse className="bear-paw-wave" cx="36" cy="100" rx="13" ry="10" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
        <ellipse cx="124" cy="100" rx="13" ry="10" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
      </svg>
    </div>
  )
}
