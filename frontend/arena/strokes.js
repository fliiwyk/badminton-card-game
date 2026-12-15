import { position } from '../src/game/layout'

// Times are in milliseconds. The heights are visual cues for the overhead
// camera. The two zones on the printed card always determine the endpoints.
const strokes = {
  short_serv: { time: 690, height: 0.19, drag: 1.15, spin: 0.85 },
  long_serv: { time: 990, height: 0.86, drag: 1.58, spin: 1.75 },
  clear: { time: 1090, height: 1, drag: 1.65, spin: 2 },
  lob: { time: 980, height: 0.91, drag: 1.45, spin: 1.8 },
  lift: { time: 945, height: 0.96, drag: 1.33, spin: 1.6 },
  defense: { time: 865, height: 0.74, drag: 1.35, spin: 1.75 },
  drop: { time: 845, height: 0.32, drag: 2.5, spin: 1.05 },
  netDrop: { time: 620, height: 0.21, drag: 2.15, spin: 0.7 },
  block: { time: 610, height: 0.16, drag: 1.66, spin: 0.8 },
  drive: { time: 525, height: 0.07, drag: 0.48, spin: 1.6 },
  attack: { time: 495, height: 0.14, drag: 0.85, spin: 1.55 },
  rush: { time: 435, height: 0.09, drag: 0.75, spin: 1.55 },
  smash: { time: 435, height: 0.15, drag: 1.14, spin: 2.5 },
  winningSmash: { time: 385, height: 0.13, drag: 1.25, spin: 2.6 },
  slice: { time: 800, height: 0.32, drag: 1.84, spin: 4.75 },
}
function kindOf({ move, from }) {
  if (move === 'drop' && from.startsWith('short')) return 'netDrop'
  if (move === 'clear' && from.startsWith('mid')) return 'lob'
  return move
}
function point(zone, side) {
  const { x, y } = position(zone, side)
  return [260 + x * 1080, 150 + y * 454]
}
export function shot(face, receiver, previous) {
  const kind = kindOf(face)
  if (kind === 'calledOut') return { kind, ms: 0, challenged: shot(previous, 1 - receiver) }
  if (kind === 'serveOut' && previous) {
    const service = shot(previous, 1 - receiver)
    // Keep the failed serve on the server's side when the replay closes.
    const [x, y] = service.start
    const u = (800 - x) / (service.end[0] - x)
    const end = [800 + Math.sign(x - 800) * 48, y + u * (service.end[1] - y)]
    return { kind, ms: 0, failedService: { ...service, end } }
  }
  const profile = strokes[kind]
  if (!profile) return { kind, receiver, ms: 0 }
  const smash = kind === 'smash' || kind === 'winningSmash'
  // Card 53 has no destination on paper. Its illustration gets a straight
  // finish from the actual reception point. Never assign a zone to the game.
  const from = face.from ?? previous.to
  const to = face.to ?? (from.endsWith('Left') ? 'midRight' : 'midLeft')
  const start = point(from, 1 - receiver)
  const end = point(to, receiver)
  const curve = kind === 'slice' ? (start[1] < 377 ? 65 : -65) : 0
  const impact = smash ? 135 : 0
  return { kind, ...profile, start, end, curve, impact, ms: profile.time + impact }
}

// Quadratic Bézier, truncated at u using de Casteljau. The guide, the preview,
// the nose of the shuttle and the direction arrow all use this same curve.
export function route({ start, end, curve }, u) {
  const dx = end[0] - start[0],
    dy = end[1] - start[1]
  const x = start[0] + dx * u
  const y = start[1] + dy * u + 4 * curve * u * (1 - u)
  const angle = Math.atan2(dy + 4 * curve * (1 - 2 * u), dx)
  const path = curve
    ? `M${start}Q${start[0] + (dx * u) / 2} ${start[1] + (dy / 2 + 2 * curve) * u} ${x} ${y}`
    : `M${start}L${x} ${y}`
  return { x, y, angle, path }
}
export function pose(stroke, progress) {
  const { time, ms, drag, height, spin, impact, kind } = stroke
  const t = Math.min(1, (progress * ms) / time)
  // Air resistance slows the cork throughout its flight. A drop loses
  // most of its forward speed as it clears the net.
  const u = -Math.expm1(-drag * t) / -Math.expm1(-drag)
  const rise = 4 * t * (1 - t)
  const altitude = height * rise
  const pitch = 0.23 + (impact ? 0.38 : height * 1.24 * (2 * t - 1)) * rise + 0.12 * t
  const roll = u * Math.PI * 2 * spin * (stroke.curve < 0 ? -1 : 1)
  const hit = impact ? Math.max(0, (progress * ms - time) / impact) : 0
  const shake = Math.sin(hit * Math.PI * 4) * (1 - hit) ** 2 * (kind === 'winningSmash' ? 4.8 : 3.4)
  return { ...route(stroke, u), u, altitude, pitch, roll, shake }
}
