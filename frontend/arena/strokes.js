import { position } from '../src/game/layout'
import { canChallenge } from '../src/game/engine'
import { flightPace } from './pace.js'

// Relative times in milliseconds, before the common flight pace. The heights are visual cues for the overhead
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
  spin: { time: 620, height: 0.21, drag: 2.15, spin: 5 },
  block: { time: 610, height: 0.16, drag: 1.66, spin: 0.8 },
  drive: { time: 525, height: 0.07, drag: 0.48, spin: 1.6 },
  attack: { time: 495, height: 0.14, drag: 0.85, spin: 1.55 },
  rush: { time: 435, height: 0.09, drag: 0.75, spin: 1.55 },
  smash: { time: 435, height: 0.15, drag: 1.14, spin: 2.5 },
  winningSmash: { time: 385, height: 0.13, drag: 1.25, spin: 2.6 },
  slice: { time: 800, height: 0.32, drag: 1.84, spin: 4.75 },
}
// The printed card keeps its own drawing. On the court, the centre of a deep
// shuttle rests here so that its cork, about 28 units ahead, lands inside the
// back alley (0 to 64 units from the baseline).
const deep = 44
function point(zone, side) {
  const { x, y } = position(zone, side)
  const along = zone.startsWith('long') ? (side ? 1080 - deep : deep) : x * 1080
  return [260 + along, 150 + y * 454]
}
export function shot(face, receiver, previous) {
  const kind = face.move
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
  const from = face.from ?? face.smashFrom ?? previous.to
  const to = face.to ?? (from.endsWith('Left') ? 'midRight' : 'midLeft')
  const start = point(from, 1 - receiver)
  const end = point(to, receiver)
  const curve = kind === 'slice' ? (start[1] < 377 ? 65 : -65) : 0
  const impact = smash ? 135 : 0
  const golden = canChallenge(face)
  const fire = smash ? (golden ? 2 : 1) : 0
  // Keep the cadence of each family while allowing a crosscourt shot a
  // little more travel time. The smash audio uses this same duration.
  const length = Math.hypot(end[0] - start[0], end[1] - start[1])
  const stretch = Math.max(-1, Math.min(1, (length - 570) / 310))
  const time = Math.round(flightPace * profile.time * (1 + 0.075 * stretch))
  return { kind, ...profile, player: 1 - receiver, time, start, end, curve, impact, fire, golden, ms: time + impact }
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
  // Integrate quadratic drag along the printed path. Its derivative gives
  // the ground speed used for pitch, even for the curved end of a slice.
  const k = Math.expm1(drag)
  const u = t === 1 ? 1 : Math.log1p(k * t) / drag
  const speed = k / (drag * (1 + k * t))
  const frame = route(stroke, u)
  const dx = stroke.end[0] - stroke.start[0]
  const dy = stroke.end[1] - stroke.start[1] + 4 * stroke.curve * (1 - 2 * u)
  const horizontal = speed * Math.hypot(dx, dy)
  // High clears rise early, drops hold their height a little longer.
  // The receiving zone is a racket contact, not a bounce on the floor.
  const soft = kind === 'drop' || kind === 'netDrop' || kind === 'spin'
  const skew = impact ? 0.5 : soft ? -0.28 : height * 0.29
  const arc = 4 * t * (1 - t)
  const taper = 1 + skew * (1 - 2 * t)
  const altitude = height * arc * taper
  const vertical = height * (4 * (1 - 2 * t) * taper - 2 * skew * arc)
  const slope = impact ? 0.5 + 0.27 * u : -vertical * 168 / horizontal
  const flightPitch = 1.35 * Math.tanh(slope / 1.35)
  const receive = Math.max(0, (t - 0.84) / 0.16)
  const restPitch = impact ? 0.54 : 0.19 + 0.27 * height + (soft ? 0.28 : 0)
  const pitch = flightPitch + (restPitch - flightPitch) * receive * receive * (3 - 2 * receive)
  // The feathers keep spinning as the cork brakes. Much more visible on a slice.
  const roll = (0.66 * u + 0.34 * t) * Math.PI * 2 * spin * (stroke.curve < 0 ? -1 : 1)
  // Only a Spin tumbles. The cork sways around the path and settles on arrival.
  const tumble = kind === 'spin' ? 0.62 * Math.sin(t * Math.PI * 5) * (1 - t) : 0
  const hit = impact ? Math.max(0, (progress * ms - time) / impact) : 0
  const shake = Math.sin(hit * Math.PI * 4) * (1 - hit) ** 2 * (kind === 'winningSmash' ? 4.8 : 3.4)
  return { ...frame, u, altitude, pitch, roll, tumble, shake }
}
