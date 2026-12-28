import { aloft } from './strokes'

// A tapered section of the same curve as the flight. Its centre never cuts
// across a slice or a clear. Using flight progress keeps pauses and resizes exact.
export function goldPose(stroke, frame) {
  if (!stroke.golden || !frame || frame.u <= 0 || frame.u >= 1) return null
  const { u } = frame
  const distance = Math.hypot(stroke.end[0] - stroke.start[0], stroke.end[1] - stroke.start[1])
  const fade = Math.min(1, (1 - u) * 7)
  const reach = stroke.fire ? 385 : 265
  const span = Math.min(u, (reach / distance) * Math.sqrt(fade))
  // The wide end sits under the feathers. Leave room for the smash flame.
  const width = (stroke.fire ? 13 : 17) * Math.min(1, (span * distance) / 100) * fade
  return Array.from({ length: 21 }, (_, i) => {
    const k = i / 20
    const { x, y, angle } = aloft(stroke, u - span * (1 - k))
    return { k, x, y, nx: -Math.sin(angle) * width, ny: Math.cos(angle) * width }
  })
}

export function createGoldTrail(anchor) {
  anchor.insertAdjacentHTML(
    'beforebegin',
    `<g id="goldTrail" display="none" pointer-events="none">
      <path fill="#f69712"/><path fill="#ffd33c"/><path fill="#fff5b0"/><path fill="#ffdc56"/>
    </g>`,
  )
  const trail = anchor.previousElementSibling
  const [edge, gold, light, wisps] = trail.children
  let visible = false
  return (stroke, frame) => {
    const pose = goldPose(stroke, frame)
    if (visible !== Boolean(pose)) {
      visible = Boolean(pose)
      trail.setAttribute('display', visible ? 'inline' : 'none')
    }
    if (!pose) return
    const { roll } = frame
    // Each side leaves the point of the tail, bends by its middle offset and
    // ends beside the feathers.
    const side = (middle, end) =>
      pose.map(({ k, x, y, nx, ny }) => {
        const offset = 2 * k * (1 - k) * middle + k * k * end
        return x + nx * offset + ' ' + (y + ny * offset)
      })
    const band = (a, b, left, right) => 'M' + [...side(left, a), ...side(right, b).reverse()].join('L') + 'Z'
    // Let the reflection move with the cork's spin. On a smash the flames
    // already draw the two outer streaks.
    const spin = 0.13 * Math.sin(roll * 0.6)
    edge.setAttribute('d', band(-1, 1, -0.31, 0.31))
    gold.setAttribute('d', band(-0.88, 0.63, -0.26, 0.18))
    light.setAttribute('d', band(-0.52, 0.08, -0.11 + spin, 0.07 + spin))
    wisps.setAttribute(
      'd',
      stroke.fire
        ? ''
        : band(-0.86, -0.86, -1.65 + spin, -1.33 + spin) + band(0.9, 0.9, 1.02 + spin, 1.25 + spin),
    )
  }
}
