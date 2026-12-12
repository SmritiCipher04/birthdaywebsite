import confetti from 'canvas-confetti'

const SKY_PALETTE = [
  '#38bdf8', // sky-400
  '#7dd3fc', // sky-300
  '#bae6fd', // sky-200
  '#0284c7', // sky-600
  '#ffffff', // cloud white
  '#fbcfe8', // soft warm blush accent
  '#fde68a', // warm star gold
]

export function fireSkyConfetti(originY = 0.65) {
  void confetti({
    particleCount: 65,
    spread: 75,
    origin: { y: originY },
    colors: SKY_PALETTE,
    ticks: 180,
    scalar: 1.05,
  })
}

export function fireGrandCelebration() {
  const end = Date.now() + 1800

  const frame = () => {
    void confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
      colors: SKY_PALETTE,
    })
    void confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
      colors: SKY_PALETTE,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }

  frame()
}

export function fireSparkleBurst(xRatio = 0.5, yRatio = 0.5) {
  void confetti({
    particleCount: 28,
    spread: 55,
    startVelocity: 24,
    origin: { x: xRatio, y: yRatio },
    colors: SKY_PALETTE,
    scalar: 0.85,
    ticks: 110,
  })
}
