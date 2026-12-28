import { aloft, travel } from './strokes'

// The tail keeps this much of the flight, in milliseconds. A fast shot draws a
// long tail and a braking shuttle a short one, without any other setting.
const memory = 330
const steps = (n, from, to) => Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n)

// A closed band around the visible path. It starts from a thin point.
function band(stroke, shares, width) {
  const points = shares.map((u) => aloft(stroke, u))
  const edge = (side) =>
    points.map(({ x, y, angle }, i) => {
      const half = side * width(i / (points.length - 1))
      return (x - Math.sin(angle) * half).toFixed(1) + ' ' + (y + Math.cos(angle) * half).toFixed(1)
    })
  return 'M' + [...edge(1), ...edge(-1).reverse()].join('L') + 'Z'
}
export function cometPose(stroke, frame) {
  if (stroke.golden || !frame || frame.u <= 0 || frame.u >= 1) return null
  // The tail closes up on the shuttle just before the reception.
  const kept = (memory / stroke.time) * Math.min(1, (1 - frame.t) * 6)
  const from = travel(stroke, frame.t - kept)
  const length = Math.hypot(stroke.end[0] - stroke.start[0], stroke.end[1] - stroke.start[1])
  // The threads of a Spin wind around a thinner comet.
  const width = (stroke.kind === 'spin' ? 8 : 18) * Math.min(1, ((frame.u - from) * length) / 70)
  return { from, to: frame.u, width }
}

const ink = {
  gold: ['#ffcf46', '#ffe48c'],
  fire: ['#f3411b', '#ffb52e', '#ffd75c', '#fff7dd'],
}
function tint(gradient, colors, opacities = []) {
  colors.forEach((color, i) => {
    gradient.children[i].style.stopColor = color
    if (opacities[i] !== undefined) gradient.children[i].style.stopOpacity = opacities[i]
  })
}
function aim(gradient, a, b) {
  for (const [key, value] of Object.entries({ x1: a.x, y1: a.y, x2: b.x, y2: b.y })) gradient.setAttribute(key, value)
}
const gradient = (id, stops) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse">${stops.map((at) => `<stop offset="${at}"/>`).join('')}</linearGradient>`

// The line left behind a shot. It stays on the court until the answer, so the
// origin of the shuttle and the colour of its player remain easy to read.
export function createTrace(guide) {
  guide.insertAdjacentHTML(
    'beforeend',
    `${gradient('traceInk', [0, 0.28, 0.8])}<path id="trace" fill="url(#traceInk)" stroke="#0d2b2b" stroke-opacity=".45" stroke-width="2.5" paint-order="stroke"/>`,
  )
  const [colors, line] = [...guide.children].slice(-2)
  return (stroke, u) => {
    line.style.display = stroke && u > 0 ? '' : 'none'
    if (!stroke || u <= 0) return
    const player = `var(--player${stroke.player})`
    tint(colors, [player, player, stroke.golden ? ink.gold[0] : '#fff7dd'])
    aim(colors, { x: stroke.start[0], y: stroke.start[1] }, { x: stroke.end[0], y: stroke.end[1] })
    line.setAttribute('d', band(stroke, steps(36, 0, u), (k) => 1.6 + 3.2 * k))
    line.style.opacity = u < 1 ? '.75' : '1'
  }
}

export function createComet(anchor) {
  anchor.insertAdjacentHTML(
    'beforebegin',
    `<g id="comet" display="none" pointer-events="none">
      ${gradient('cometGlow', [0, 0.6, 1])}${gradient('cometCore', [0, 0.55, 1])}
      <path fill="url(#cometGlow)"/><path fill="url(#cometCore)"/>
    </g>`,
  )
  const comet = anchor.previousElementSibling
  const [glow, core, outer, inner] = comet.children
  let visible = false
  return (stroke, frame) => {
    const pose = cometPose(stroke, frame)
    if (visible !== Boolean(pose)) {
      visible = Boolean(pose)
      comet.setAttribute('display', visible ? 'inline' : 'none')
    }
    if (!pose) return
    const player = `var(--player${stroke.player})`
    const soft = `var(--player${stroke.player}-soft)`
    const [red, orange, sun, cream] = ink.fire
    tint(glow, stroke.fire ? [red, red, orange] : [player, player, soft], [0, 0.55, 0.9])
    tint(core, stroke.fire ? [orange, sun, cream] : [player, soft, '#fffaf0'], [0, 0.75, 1])
    const { from, to, width } = pose
    for (const colors of [glow, core]) aim(colors, aloft(stroke, from), frame.seen)
    const shares = steps(22, from, to)
    outer.setAttribute('d', band(stroke, shares, (k) => width * k ** 0.7))
    inner.setAttribute('d', band(stroke, shares, (k) => width * 0.52 * k ** 0.7))
  }
}
