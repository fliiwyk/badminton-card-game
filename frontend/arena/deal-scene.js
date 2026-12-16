// One overhead shot, measured in metres. Only the framing and the landing marks
// depend on the screen. No DOM, game state, frame counter or random draws.
import { Group, PerspectiveCamera, Scene, MathUtils } from 'three'

const { lerp: mix, smoothstep: ease } = MathUtils
const rad = Math.PI / 180
export const cardWidth = 0.063
export const printWidth = 360

// The camera looks straight down the Z axis. Express the physical sheet in
// CSS pixels relative to the viewport centre, with Y pointing down. Keep
// perspective in the same matrix as the pose so no ancestor can flatten it.
export function projectSheet(matrix, node, camera, focal) {
  const { x, y, z } = node.position
  const pixels = focal / (camera.position.z - z)
  const scale = (pixels * cardWidth * node.scale.x) / printWidth
  matrix.makeRotationFromQuaternion(node.quaternion)
  const m = matrix.elements
  for (const i of [0, 4, 8]) {
    const axis = i === 4 ? -scale : scale
    m[i] *= axis
    m[i + 1] *= -axis
    m[i + 2] *= axis
    m[i + 3] = -m[i + 2] / focal
  }
  matrix.setPosition(x * pixels, -y * pixels, 0)
  return matrix
}
export const duration = 1.96
const shuffleTime = 0.4
export const redealDuration = 1.52 + shuffleTime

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

export function build(targets = marks(), width = 1600, height = 1000, betweenSets = false) {
  const scene = new Scene()
  const camera = new PerspectiveCamera(43, width / height, 0.005, 5)
  const items = targets.map((mark) => {
    const node = new Group()
    node.name = mark.kind + (mark.index ?? '')
    scene.add(node)
    return node
  })
  let frame
  function resize(w, h, slots, netY = h / 2) {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    const focal = h / (2 * Math.tan((camera.fov * rad) / 2))
    const unit = slots.find((s) => s.kind === 'hand').width / cardWidth
    frame = { w, h, slots, netY, focal, unit, distance: focal / unit }
  }
  resize(width, height, targets)
  // Collect the backs at the net. Split odd and even layers into two
  // packets, interleave them from the bottom up, then deal the new hands.
  function redeal(seconds) {
    const { w, h, slots, netY, unit, distance } = frame
    const shuffle = MathUtils.clamp((seconds - 0.46) / shuffleTime, 0, 1)
    const t = seconds - shuffle * shuffleTime
    camera.position.z = camera.focus = distance
    items.forEach((card, j) => {
      const { kind, index, angle, x, y, width, hidden } = slots[j]
      const row = index !== undefined
      const serve = kind === 'serve'
      const side = kind === 'rival' ? -1 : 1
      const lane = row ? (index - 3) / 3 : serve ? -1 : 1
      const layer = j / items.length
      const packet = j % 2 ? 1 : -1
      const split = ease(shuffle, 0, 0.4) - ease(shuffle, 0.4 + layer * 0.27, 0.71 + layer * 0.29)
      const offset = row ? (side > 0 ? index : 6 - index) * 0.024 : 0
      const gather = ease(t, offset * 0.55, 0.38 + offset * 0.52)
      const start = row ? 0.46 + offset : serve ? 0.79 : 0.54
      const end = row ? (side > 0 ? 1.29 : 1.16) + offset : serve ? 1.5 : 1.18
      const travel = ease(t, start, end)
      const stack = gather - travel
      const bank = Math.sin(Math.PI * travel)
      const scoop = Math.sin(Math.PI * gather)
      const flip = serve || (kind === 'hand' && !hidden) ? ease(t, start + 0.12, end - 0.1) : 0
      const fan = row ? Math.min(w * (w < h ? 0.1 : 0.19), h * 0.34) * lane : 0
      const lift =
        stack * (0.025 + layer * 0.012) + scoop * 0.033 + bank * (0.035 + 0.016 * layer) + split * 0.012
      // The court sits higher on phones. Project the centre of each sheet
      // onto the net even when the cards are at different heights.
      const arc = Math.min(w, h) * (row ? -side * (0.07 - lane ** 2 * 0.08) : -0.08)
      const metresPerPixel = (1 - lift / distance) / unit
      card.position.set(
        ((x - w / 2) * (1 - stack) + fan * bank) * metresPerPixel +
          stack * (layer - 0.5) * 0.006 +
          packet * split * cardWidth * 0.77,
        (h / 2 - mix(y, netY, stack) + arc * bank) * metresPerPixel,
        lift,
      )
      card.scale.setScalar(mix(width / (cardWidth * unit), 1.13, stack))
      card.rotation.set(
        side * (scoop * 24 - bank * 20) * rad,
        Math.PI * flip + (lane * (bank * 24 - scoop * 14) + packet * split * 15) * rad,
        (mix(-angle, -9 + 12 * layer, stack) + lane * (scoop * 18 - bank * 23) - packet * split * 10) * rad,
        'ZXY',
      )
      card.userData.lift = stack + bank * 0.3
    })
  }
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
    at: betweenSets ? redeal : at,
    resize,
    duration: betweenSets ? redealDuration : duration,
    fps: 60,
    keys: betweenSets
      ? [0, 0.21, 0.45, 0.62, 0.74, 0.86, 1.18, 1.48, 1.75, redealDuration]
      : [0, 0.24, 0.46, 0.74, 0.98, 1.22, 1.52, 1.78, 1.96],
  }
}
