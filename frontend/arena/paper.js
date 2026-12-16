import { Euler, MathUtils, Matrix4 } from 'three'

const { lerp: mix, smoothstep: ease, DEG2RAD: rad } = MathUtils

// Progress is local to each card. The bottom corner touches first, then
// the opposite edge rocks down. Contact also triggers the paper sample.
export const contact = 0.79
export function placement(start, end, t, opponent, dropped, initialLift = 1) {
  const u = Math.min(1, t / contact)
  const travel = ease(u, 0, 1)
  const arch = 4 * u * (1 - u)
  const rise = dropped ? (1 - u * u) * mix(initialLift, 1, travel) : arch
  const settle = (t - contact) / (1 - contact)
  const rock = settle <= 0 ? 1 : (1 - settle) ** 2 * Math.cos(5.2 * settle)
  const bank = Math.sin(Math.PI * u) * (dropped ? 0.55 : 1)
  const card = {
    x: mix(start.x, end.x, travel) - (opponent ? 74 : 32) * arch + 5 * travel * rock,
    y: mix(start.y, end.y, travel) - (opponent ? 8 : 54) * arch - 4 * travel * rock,
    angle: mix(start.angle, end.angle, travel) - bank * (opponent ? 7 : 12) + 2.4 * travel * rock,
    scale: mix(start.scale, end.scale, travel),
    pitch: (start.pitch || 0) * (1 - travel) + bank * (opponent ? -18 : 19) + 7 * travel * rock,
    yaw: (start.yaw || 0) * (1 - travel) + 29 * Math.sin(2 * Math.PI * u) * bank - 5 * travel * rock,
  }
  return { pose: card, lift: rise, flip: opponent ? ease(t, 0.05, 0.55) : 1 }
}

// Units are those of the table's SVG viewBox. A single perspective projection
// puts a physical, double-sided card directly over the original print at rest.
// Project the four corners onto the table along the hall light for the shadow.
export function projector() {
  const rotation = new Euler()
  const matrix = new Matrix4()
  const focal = 1540
  return (pose, lift, flip, unit, midY) => {
    const { x, y, angle, scale, pitch = -10 * lift, yaw = 0 } = pose
    // The local +Z surface is the back. The face is printed on the -Z surface.
    rotation.set(pitch * rad, yaw * rad - flip * Math.PI, angle * rad, 'ZXY')
    matrix.makeRotationFromEuler(rotation)
    const m = matrix.elements
    const dx = x - 800
    // The print is centred at y = 257 and has six extra units of cut edge.
    const dy = y - midY + 3 * scale
    const height = scale * (Math.abs(m[2]) * 180 + Math.abs(m[6]) * 260)
    const z = height + lift * 184
    const distance = 1 - z / focal
    const k = scale * unit
    const facing = (i) => m[i + 2] - (m[i] * dx + m[i + 1] * dy) / focal
    const faceUp = facing(8) < 0
    const side = faceUp ? -1 : 1
    const edgeX = facing(0) > 0 ? 180 : -180
    const edgeY = facing(4) > 0 ? 260 : -260
    const nx = side * m[8]
    const ny = side * m[9]
    const nz = side * m[10]
    const incident = -0.37 * nx - 0.46 * ny + 0.806 * nz
    const light = Math.max(0, incident)
    const sheen = (nx + dx / focal * 0.4) * 0.82 - ny * 0.46
    const shadow = [
      k * (m[0] + 0.24 * m[2]), k * (m[1] + 0.34 * m[2]),
      k * (m[4] + 0.24 * m[6]), k * (m[5] + 0.34 * m[6]),
      (dx + 0.24 * z) * unit, (dy + 0.34 * z + 6) * unit,
    ]
    // WebKit can flatten a nested 3D edge or drop its perspective divide.
    // Use a weak perspective camera about the sheet centre. Project each
    // local axis once, then reuse it for both the print and the cut edges.
    for (const i of [0, 4, 8]) {
      m[i] = ((m[i] + (dx * m[i + 2]) / focal) * k) / distance
      m[i + 1] = ((m[i + 1] + (dy * m[i + 2]) / focal) * k) / distance
    }
    function plane(u, v, normal, offset, sign = 1) {
      const px = dx * unit + offset * m[normal]
      const py = dy * unit + offset * m[normal + 1]
      return `matrix(${sign * m[u]},${sign * m[u + 1]},${m[v]},${m[v + 1]},${px},${py})`
    }
    return {
      transform: plane(0, 4, 8, side * 3, side),
      longEdge: plane(8, 4, 0, edgeX),
      shortEdge: plane(0, 8, 4, edgeY),
      shadow: `matrix(${shadow.join(',')})`,
      faceUp,
      reflection: lift * (0.22 + 0.59 * light ** 5),
      sweep: 312 * sheen,
      shade: lift * 0.34 * (1 - light),
    }
  }
}
