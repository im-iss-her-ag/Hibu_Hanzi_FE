// Splashes, foam bubbles and confetti: a fixed pool of dots animated by the compositor.
const DOTS = 36

export interface Fx {
  splash: (x: number, y: number, n?: number, reach?: number) => void
  bubble: (x: number, y: number) => void
  confetti: (x: number, y: number) => void
}

const PARTY = ['#ffc53d', '#ff6b5e', '#7ff0e4', '#b377f0', '#fff3d6', '#4fd37a']

export function createFx(host: HTMLElement): Fx & { destroy: () => void } {
  const dots = Array.from({ length: DOTS }, () => host.appendChild(document.createElement('i')))
  let at = 0
  const fire = (x: number, y: number, size: number, color: string, frames: Keyframe[], duration: number) => {
    const d = dots[at++ % DOTS]
    d.getAnimations().forEach((a) => a.cancel())
    d.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;background:${color}`
    d.animate(frames, { duration, easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' })
  }
  const to = (x: number, y: number, s = 1, r = 0) => `translate3d(${x}px, ${y}px, 0) scale(${s}) rotate(${r}deg)`
  return {
    splash(x, y, n = 9, reach = 46) {
      for (let i = 0; i < n; i++) {
        const dx = (i / Math.max(1, n - 1) - 0.5) * reach * 1.8 + (Math.random() - 0.5) * 14
        const up = reach * (0.5 + Math.random() * 0.7)
        fire(x, y, 6 + Math.random() * 7, i % 3 ? '#fff3d6' : '#9fe8f0', [
          { transform: to(0, 0), opacity: 1 },
          { transform: to(dx * 0.6, -up), opacity: 1, offset: 0.45 },
          { transform: to(dx, up * 0.3, 0.3), opacity: 0 },
        ], 520 + Math.random() * 180)
      }
    },
    bubble(x, y) {
      fire(x, y + (Math.random() - 0.5) * 8, 5 + Math.random() * 7, '#fff3d6', [
        { transform: to(0, 0, 0.6), opacity: 0.95 },
        { transform: to(-18 - Math.random() * 20, -6 - Math.random() * 16, 1.2), opacity: 0 },
      ], 620)
    },
    confetti(x, y) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2
        const r = 56 + Math.random() * 74
        const dx = Math.cos(a) * r
        const dy = Math.sin(a) * r * 0.8
        fire(x, y, 10 + Math.random() * 7, PARTY[i % PARTY.length], [
          { transform: to(0, 0, 0.4), opacity: 1 },
          { transform: to(dx, dy, 1, 200), opacity: 1, offset: 0.55 },
          { transform: to(dx * 1.15, dy + 50, 0.6, 380), opacity: 0 },
        ], 900 + Math.random() * 300)
      }
    },
    destroy() {
      dots.forEach((d) => d.remove())
    },
  }
}
