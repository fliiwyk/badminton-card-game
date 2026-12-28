import { aloft } from './strokes'

// Two threads wound around the path of a Spin, right behind the feathers.
// They follow the flight progress, so pauses and resizes stay exact.
export function swirlPose(stroke, frame) {
  if (stroke.kind !== 'spin' || !frame || frame.u <= 0 || frame.u >= 1) return null
  const distance = Math.hypot(stroke.end[0] - stroke.start[0], stroke.end[1] - stroke.start[1])
  const fade = Math.min(1, (1 - frame.u) * 5)
  const span = Math.min(frame.u, (165 / distance) * fade)
  const width = 17 * Math.min(1, (span * distance) / 70)
  return [1, -1].map((side) =>
    Array.from({ length: 25 }, (_, i) => {
      const k = i / 24
      const { x, y, angle } = aloft(stroke, frame.u - span * (1 - k))
      const turn = frame.roll * 0.45 + ((k * span * distance) / 62) * Math.PI * 2
      // The threads start from a point and open towards the feathers.
      const offset = side * width * Math.sqrt(k) * Math.sin(turn)
      return [x - Math.sin(angle) * offset, y + Math.cos(angle) * offset]
    }),
  )
}

export function createSwirl(anchor) {
  anchor.insertAdjacentHTML(
    'beforebegin',
    `<g id="spinSwirl" display="none" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
      <path stroke-width="3.4" opacity=".6"/><path stroke-width="4.2" opacity=".95"/>
    </g>`,
  )
  const swirl = anchor.previousElementSibling
  const [back, front] = swirl.children
  let visible = false
  return (stroke, frame) => {
    const threads = swirlPose(stroke, frame)
    if (visible !== Boolean(threads)) {
      visible = Boolean(threads)
      swirl.setAttribute('display', visible ? 'inline' : 'none')
    }
    if (!threads) return
    // Gold still announces Point gagnant, on this effect too.
    back.setAttribute('stroke', stroke.golden ? '#f69712' : '#cdbdff')
    front.setAttribute('stroke', stroke.golden ? '#ffd33c' : '#fff7dd')
    threads.forEach((points, i) => [front, back][i].setAttribute('d', 'M' + points.map((p) => p.join(' ')).join('L')))
  }
}
