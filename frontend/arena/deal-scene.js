// One overhead shot, measured in metres. Only the framing and the landing marks
// depend on the screen. No DOM, game state, frame counter or random draws.
import { Group, PerspectiveCamera, Scene, MathUtils } from 'three'

const { lerp: mix, smoothstep: ease } = MathUtils
const rad = Math.PI / 180
export const cardWidth = 0.063
export const duration = 1.96

// Standalone marks for blocking and reverse-time checks without a browser.
function marks() {
  const row = (upper) =>
    Array.from({ length: 7 }, (_, i) => ({
      x: 800 + (i - 3) * (upper ? 77 : 160),
      y: upper ? 60 : 825,
      width: upper ? 68 : 144,
      angle: (i - 3) * (upper ? -1.35 : 1.04),
      kind: upper ? 'rival' : 'hand',
      index: i,
    }))
  return [
    ...row(true),
    ...row(false),
    { kind: 'deck', x: 1500, y: 380, width: 137, angle: 6 },
    { kind: 'serve', x: 100, y: 380, width: 151, angle: -3.5 },
  ]
}

export function build(targets = marks(), width = 1600, height = 1000) {
  const scene = new Scene()
  const camera = new PerspectiveCamera(43, width / height, 0.005, 5)
  const items = targets.map((mark) => {
    const node = new Group()
    node.name = mark.kind + (mark.index ?? '')
    scene.add(node)
    return node
  })
  let frame
  function resize(w, h, slots) {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const focal = h / (2 * Math.tan((camera.fov * rad) / 2))
    const unit = slots.find((s) => s.kind === 'hand').width / cardWidth
    frame = { w, h, slots, focal, unit, distance: focal / unit }
  }
  resize(width, height, targets)
  function at(t) {
    const { w, h, slots, focal, unit, distance } = frame
    const short = Math.min(w, h)
    const close = Math.min(w * 0.55, h * 0.414)
    const open = ease(t, 0.12, 1.5)
    const lift = ease(t, 0, 0.32)
    const cameraStart = (focal * cardWidth) / close + 0.035
    camera.position.z = mix(cameraStart, distance, open)
    camera.focus = mix((focal * cardWidth) / close, distance, ease(t, 0.45, 1.78))

    items.forEach((card, j) => {
      const slot = slots[j],
        { kind, index } = slot
      const upper = kind === 'rival'
      const serve = kind === 'serve'
      const row = upper || kind === 'hand'
      const lane = row ? (index - 3) / 3 : serve ? -1 : 1
      const side = upper ? -1 : 1
      const layer = items.length - 1 - j
      const delay = row ? (upper ? 6 - index : index) * 0.041 : 0
      const arrival = row ? (upper ? 1.245 : 1.472) + delay : serve ? 1.905 : 1.41
      const departure = row ? 0.13 + delay * 0.56 : serve ? 0.33 : 0.31
      const breakTime = row ? 0.735 + delay * 0.44 : serve ? 0.99 : 0.78
      const fan = ease(t, departure, breakTime)
      const settle = ease(t, breakTime - 0.092, arrival)
      const bank = Math.sin(Math.PI * ease(t, departure, arrival))
      const ripple = Math.sin((Math.PI * 2 * (t - departure)) / (arrival - departure)) * bank
      const impact = Math.sin(Math.PI * ease(t, arrival - 0.078, arrival + 0.048))
      const flip = serve
        ? ease(t, 1.015, 1.443)
        : kind === 'hand' && !slot.hidden
          ? ease(t, 0.747 + delay, 1.199 + delay)
          : 0

      // The pack opens in two opposing arcs. Cards on the outer lanes
      // skim past the lens as the middle pair take a shallower path.
      const fanX = row
        ? 0.5 + lane * 0.329 + side * (0.029 + 0.011 * Math.cos(index * 3))
        : serve
          ? 0.45
          : 0.855
      const fanY = row
        ? 0.47 + side * (0.251 - 0.077 * lane ** 2 + 0.029 * Math.cos(index * 2.45))
        : serve
          ? 0.458
          : 0.457
      const stagger = row ? Math.sin(2.4 * index + side) : 0
      const wave = short * ripple
      const x =
        mix(mix(w * 0.5 + short * (0.037 * (1 - lift) - 0.0016 * layer), w * fanX, fan), slot.x, settle) +
        wave * (row ? 0.061 * side : -0.048) +
        short * (serve ? -0.092 : 0.018 * stagger) * Math.sin(settle * Math.PI)
      const y =
        mix(mix(h * 0.5 + short * (0.074 * (1 - lift) + 0.0021 * layer), h * fanY, fan), slot.y, settle) +
        wave * (row ? 0.036 * stagger : 0.029) -
        short * (serve ? 0.104 : 0.013) * Math.sin(settle * Math.PI) -
        impact * slot.width * 0.017
      const spread = row
        ? Math.min(w * 0.139, h * 0.189) * (1 + 0.17 * stagger)
        : short * (serve ? 0.234 : 0.157)
      const startWidth = (close * (0.84 + 0.16 * lift)) / (1 + layer * 0.008)
      const size = mix(mix(startWidth, spread, fan), slot.width, settle) * (1 + 0.022 * impact)
      const scale = mix(1, slot.width / (unit * cardWidth), settle)
      const depth = (focal * cardWidth * scale) / size
      card.position.set(
        ((x - w / 2) * depth) / focal,
        ((h / 2 - y) * depth) / focal,
        camera.position.z - depth,
      )
      card.scale.setScalar(scale)
      const twist = row ? -lane * 32 - side * 16 + 9 * stagger : serve ? 9 : -21
      const roll = mix(mix(-13 + 19 * lift + layer * 0.55, twist, fan), -slot.angle, settle)
      const pitch = (-18 + 24 * lift) * (1 - fan) + bank * (row ? 20 * side + 12 * stagger : -8)
      const yaw = (24 - 33 * lift) * (1 - fan) + bank * (row ? -lane * 37 + 19 * stagger : serve ? -9 : 32)
      card.rotation.set(
        pitch * rad,
        yaw * rad + flip * Math.PI,
        (roll + ripple * (row ? 34 : -13)) * rad,
        'ZXY',
      )
      card.userData.lift = 1 - settle
    })
  }
  return {
    scene,
    camera,
    items,
    at,
    resize,
    duration,
    fps: 60,
    keys: [0, 0.24, 0.46, 0.74, 0.98, 1.22, 1.52, 1.78, 1.96],
  }
}
