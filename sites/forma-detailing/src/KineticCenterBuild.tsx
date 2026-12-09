import { useEffect, useRef } from 'react'

const phrases = [
  ['Чистота', 'линий'],
  ['Глубина', 'цвета'],
  ['Точность', 'ухода'],
]

const ease = 'cubic-bezier(0.2, 0.8, 0.2, 1)'
const gap = 12

export default function KineticCenterBuild() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    let cancelled = false
    const animations = new Set<Animation>()
    const timers = new Set<number>()
    const pause = (ms: number) => new Promise<void>((resolve) => {
      const timer = window.setTimeout(() => { timers.delete(timer); resolve() }, ms)
      timers.add(timer)
    })
    const animate = (element: HTMLElement, frames: Keyframe[], duration: number) => {
      const animation = element.animate(frames, { duration, easing: ease, fill: 'forwards' })
      animations.add(animation)
      void animation.finished.catch(() => undefined).finally(() => animations.delete(animation))
      return animation.finished.catch(() => undefined)
    }
    const pose = (x: number, y = 0, opacity = 1, blur = 0) => ({
      transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
      opacity,
      filter: `blur(${blur}px)`,
    })
    const positions = (widths: number[]) => {
      let left = -(widths.reduce((sum, width) => sum + width, 0) + gap * (widths.length - 1)) / 2
      return widths.map((width) => {
        const x = left + width / 2
        left += width + gap
        return x
      })
    }

    const run = async () => {
      for (let phraseIndex = 0; phraseIndex < phrases.length && !cancelled; phraseIndex += 1) {
        const line = document.createElement('span')
        line.className = 'kinetic-line'
        stage.replaceChildren(line)
        const words: HTMLSpanElement[] = []
        let currentPositions: number[] = []

        for (const [index, text] of phrases[phraseIndex].entries()) {
          if (cancelled) return
          const word = document.createElement('span')
          word.className = 'kinetic-word'
          word.textContent = text
          line.appendChild(word)
          const nextPositions = positions(Array.from(line.children, (node) => (node as HTMLElement).offsetWidth))
          const moves = words.map((item, i) => animate(item, [pose(currentPositions[i]), pose(nextPositions[i])], 500))
          const start = index === 0 ? pose(0, 6, 0, 2) : pose(nextPositions[index] + 48, 0, 0, 2)
          const end = pose(nextPositions[index])
          Object.assign(word.style, start)
          moves.push(animate(word, [start, end], index === 0 ? 420 : 500))
          await Promise.all(moves)
          if (cancelled) return
          words.push(word)
          currentPositions = nextPositions
          words.forEach((item, i) => Object.assign(item.style, pose(currentPositions[i])))
        }

        if (phraseIndex === phrases.length - 1) break
        await pause(2300)
        if (cancelled) return
        await Promise.all(words.map((word, i) => animate(word, [pose(currentPositions[i]), pose(currentPositions[i], -5, 0, 1)], 240)))
        await pause(200)
      }
    }

    void run()
    return () => {
      cancelled = true
      timers.forEach(window.clearTimeout)
      animations.forEach((animation) => animation.cancel())
      stage.replaceChildren()
    }
  }, [])

  return (
    <div className="kinetic" role="text" aria-label="Чистота линий. Глубина цвета. Точность ухода.">
      <div className="kinetic-stage" ref={stageRef} aria-hidden="true">Чистота линий</div>
    </div>
  )
}
