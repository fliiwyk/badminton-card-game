import { district } from './district'

export function toulouse() {
  const { put, box, disc, r, flag, beam, planeTree, lamp, river, boat, club, finish } = district(31000)
  const brick = '#de7361',
    rose = '#f79477',
    stone = '#ffdfa8',
    cream = '#fff1cd',
    red = '#ba4235',
    slate = '#41445a',
    glass = '#34445f'
  const ground = 0.33
  river(-0.16, 1.64, '#ffd193', '#c06748', '#1ea5c6')
  // Quais and the brick spans of the Pont Neuf.
  for (const z of [-0.22, 1.7]) {
    const w = 2 * Math.sqrt(5.1 ** 2 - z * z)
    box(brick, 0, 0.06, z, w, 0.16, 0.17)
    box(cream, 0, 0.15, z, w + 0.02, 0.055, 0.18)
    for (let i = -4; i <= 4; i++)
      if (i !== -2 && (z < 0 || i < -2 || i > 2)) lamp(i, z < 0 ? -0.41 : 1.88, 0.5)
  }
  const bx = -1.98
  box(rose, bx, 0.16, 0.74, 0.87, 0.13, 2.38)
  for (const side of [-1, 1]) {
    const x = bx + side * 0.4
    box(red, x, 0.257, 0.74, 0.075, 0.12, 2.38)
    box(stone, x, 0.33, 0.74, 0.097, 0.046, 2.4)
    for (let j = 0; j < 3; j++) {
      const z = -0.16 + 0.6 * j
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 10,
          b = ((i + 1) * Math.PI) / 10
        beam(
          '#c5573c',
          x,
          -0.21 + 0.323 * Math.sin(a),
          z + 0.3 * (1 - Math.cos(a)),
          x,
          -0.21 + 0.323 * Math.sin(b),
          z + 0.3 * (1 - Math.cos(b)),
          0.088,
          0.12,
        )
      }
    }
  }
  for (const z of [-0.16, 0.44, 1.04, 1.64]) {
    box(brick, bx, -0.073, z, 1.02, 0.52, 0.188)
    for (const s of [-1, 1]) {
      put('drum', stone, bx + s * 0.512, 0.057, z, 0.153, 0.042, 0.153, 0, 0, Math.PI / 2)
      put('bell', '#643936', bx + s * 0.54, 0.057, z, 0.112, 0.033, 0.112, Math.PI / 2, Math.PI / 2)
    }
  }
  for (const [z, s] of [
    [-0.67, -1],
    [2.12, 1],
  ])
    box(stone, bx, 0.122, z, 0.81, 0.085, 0.59, 0, s * 0.34)
  boat(0.7, 0.72, 1.21)
  // Place du Capitole. End pavilions flank the columns of the central portico.
  const cx = 0.92,
    cz = -1.77
  box('#f3b280', cx, 0.047, -1, 5.32, 0.08, 1.02)
  box(rose, cx, 0.784, cz, 5.02, 1.54, 1.12)
  put('roof', red, cx, 1.75, cz, 1.26, 0.49, 5.1, Math.PI / 2)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const x = cx + s * (0.97 + j * 0.46)
      for (const d of [-1, 1]) {
        for (const y of [0.35, 0.96, 1.357]) {
          box(glass, x, y, cz + d * 0.566, 0.193, y < 0.5 ? 0.47 : 0.238, 0.039)
          box(cream, x, y - 0.14, cz + d * 0.589, 0.263, 0.041, 0.046)
        }
      }
    }
    const x = cx + 2.18 * s
    box(brick, x, 0.89, cz, 0.72, 1.75, 1.31)
    for (const d of [-1, 1]) {
      box(cream, x + d * 0.322, 0.874, cz + 0.668, 0.068, 1.75, 0.066)
      for (const y of [0.345, 1, 1.469]) {
        box(glass, x + d * 0.133, y, cz + 0.667, 0.127, 0.306, 0.05)
        box(stone, x + d * 0.133, y + 0.158, cz + 0.71, 0.17, 0.053, 0.045)
      }
    }
    put('hip', slate, x, 2.026, cz, 0.82, 0.59, 1.45)
    box(cream, x, 1.763, cz, 0.8, 0.091, 1.43)
    put('pine', '#46506b', x, 2.417, cz, 0.309, 0.253, 0.309)
  }
  for (const y of [0.63, 1.16, 1.538]) box(stone, cx, y, cz, 5.12, 0.069, 1.235)
  box(brick, cx, 0.972, cz - 0.018, 1.55, 1.9, 1.423)
  for (let i = -1; i <= 1; i++) {
    box('#492f43', cx + i * 0.456, 0.339, -1.035, 0.328, 0.6, 0.078)
    box(glass, cx + i * 0.456, 1.183, -1.021, 0.312, 0.7, 0.07)
  }
  for (let i = 0; i < 8; i++) {
    const x = cx + (i - 3.5) * 0.212
    disc('#a34239', x, 1.26, -0.914, 0.114, 1.289)
    for (const y of [0.672, 1.805]) box(cream, x, y, -0.914, 0.164, 0.13, 0.166)
  }
  for (const y of [0.651, 1.923]) box(cream, cx, y, cz + 0.086, 1.828, 0.114, 1.826)
  put('roof', stone, cx, 2.165, cz + 0.08, 1.859, 0.464, 1.89)
  put('roof', brick, cx, 2.142, -0.731, 1.36, 0.282, 0.041)
  put('drum', cream, cx, 2.108, -0.706, 0.191, 0.043, 0.191, 0, Math.PI / 2)
  flag(cx, 2.342, cz)
  // Saint-Sernin. Successive open octagonal galleries narrow under the needle.
  const tx = -2.55,
    tz = -1.78
  box('#cc6244', tx, 0.672, tz, 1.408, 1.308, 2.02)
  put('roof', '#e76638', tx, 1.544, tz, 1.58, 0.587, 2.18)
  box(brick, tx, 1.01, tz, 1.18, 1.96, 1.216)
  for (const x of [-0.48, 0, 0.48]) {
    box(cream, tx + x, 0.594, tz + 1.031, 0.106, 1.174, 0.116)
    box('#47303b', tx + x * 0.72, 0.744, tz + 1.023, 0.139, 0.476, 0.071)
  }
  for (let i = 0; i < 5; i++) {
    const y = 2.01 + i * 0.352,
      w = 1.493 - 0.136 * i
    put('bell', i % 2 ? rose : brick, tx, y, tz, w, 0.362, w, Math.PI / 8)
    put('bell', stone, tx, y + 0.184, tz, w + 0.136, 0.065, w + 0.136, Math.PI / 8)
    for (let n = 0; n < 8; n++) {
      const a = (n * Math.PI) / 4
      for (const d of [-1, 1]) {
        const x = tx + Math.sin(a) * w * 0.459 + d * 0.078 * Math.cos(a)
        const z = tz + Math.cos(a) * w * 0.459 - d * 0.078 * Math.sin(a)
        box('#67333a', x, y, z, 0.082, 0.201, 0.039, a)
        put('roof', '#67333a', x, y + 0.116, z, 0.098, 0.069, 0.043, a)
      }
    }
  }
  put('pine', '#3d5365', tx, 4.118, tz, 0.956, 1.04, 0.956, Math.PI / 8)
  disc('#ffcc62', tx, 4.702, tz, 0.05, 0.255)
  for (const [x, z] of [
    [-3.86, -1.4],
    [-3.4, -2.61],
    [-1.85, -3.39],
    [-0.93, -3.54],
    [0.06, -3.66],
    [0.99, -3.6],
    [1.96, -3.294],
    [2.814, -2.974],
    [3.972, -1.787],
  ]) {
    const h = 0.823 + r() * 0.84
    box(r() > 0.46 ? brick : rose, x, h / 2, z, 0.86, h, 0.858)
    put('roof', red, x, h + 0.19, z, 0.957, 0.42, 0.943)
    box(cream, x + 0.27, h + 0.338, z + 0.16, 0.109, 0.36, 0.15)
    for (const side of [-1, 1])
      for (const u of [-0.17, 0.17])
        for (let y = 0.298; y < h; y += 0.363) {
          box(glass, x + u, y, z + side * 0.43, 0.147, 0.213, 0.03)
          box(glass, x + side * 0.439, y, z + u, 0.035, 0.189, 0.128)
        }
  }
  for (const [x, z] of [
    [-4.29, -0.71],
    [-3.53, -0.695],
    [-1.556, -0.717],
    [3.965, -0.657],
    [4.53, -1.09],
    [-4.18, 2.24],
    [-3.44, 2.34],
    [-2.86, 2.32],
    [-3.418, 3.073],
    [-2.707, 3.491],
    [-2.08, 4.23],
    [3.346, 2.53],
    [3.983, 2.286],
    [2.827, 3.55],
    [2.531, 4.072],
  ]) {
    disc('#77b647', x, 0.067, z, 0.662, 0.086)
    planeTree(x, z, (z > 3.4 ? 0.424 : 0.712) + r() * 0.347)
  }
  for (const z of [2.91, 3.28, 3.65, 4.02]) box('#fff0c8', -1.727, 0.05, z, 0.88, 0.046, 0.276)
  for (let i = -3; i <= 3; i++) box('#cf7652', i * 0.43, 0.076, 4.374, 0.397, 0.1, 0.132)
  club(0.753, 2.97, 0, 0.91, ground)
  return finish()
}
