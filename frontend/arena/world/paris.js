import { district } from './district'

export function paris() {
  const { put, box, beam, planeTree, lamp, flag, river, boat, club, finish } = district(75007)
  river(1.37, 2.77, '#95c951', '#c49375', '#3d9bd0')
  const limestone = '#ffe3b4',
    zinc = '#3e5071',
    blue = '#294466',
    stone = '#ecc28f'
  const tz = -1.849
  // The tower has four independent feet and arched ironwork on all sides.
  const metal = '#734031',
    sunlit = '#c17742',
    rail = '#4b3540'
  box('#f1ce96', 0, 0.048, tz, 3.346, 0.077, 3.12)
  box('#7fb746', 0, 0.106, tz, 2.809, 0.054, 2.822)
  const levels = [
    [0.187, 1.159, 0.27],
    [0.722, 0.9, 0.234],
    [1.458, 0.627, 0.158],
    [2.12, 0.451, 0.119],
    [2.61, 0.297, 0.1],
    [3.536, 0.151, 0.078],
    [4.36, 0.09, 0.069],
  ]
  for (const s of [-1, 1])
    for (const d of [-1, 1]) {
      box(stone, s * 1.155, 0.161, tz + d * 1.155, 0.592, 0.256, 0.592)
      box(rail, s * 1.155, 0.323, tz + d * 1.155, 0.548, 0.109, 0.548)
      for (let i = 1; i < levels.length; i++) {
        const [y0, u, w] = levels[i - 1],
          [y1, v, q] = levels[i]
        for (const sign of [-1, 1]) {
          beam(
            metal,
            s * (u + sign * w * 0.59),
            y0,
            tz + d * (u + sign * w * 0.59),
            s * (v + sign * q * 0.59),
            y1,
            tz + d * (v + sign * q * 0.59),
            Math.max(0.049, w * 0.451),
          )
          for (const flip of [true, false]) {
            const ax = sign * w * 0.6,
              bx = -sign * q * 0.6
            beam(
              sunlit,
              s * (u + (flip ? ax : w * 0.59)),
              y0,
              tz + d * (u + (flip ? w * 0.59 : ax)),
              s * (v + (flip ? bx : q * 0.59)),
              y1,
              tz + d * (v + (flip ? q * 0.59 : bx)),
              0.038,
            )
          }
        }
        if (i >= 3) {
          beam(sunlit, s * u, y0, tz + d * u, -s * v, y1, tz + d * v, 0.036)
          beam(sunlit, s * u, y0, tz + d * u, s * v, y1, tz - d * v, 0.036)
        }
      }
    }
  for (const side of [-1, 1])
    for (const axis of [0, 1]) {
      const pos = (i) => {
        const a = (i / 16) * Math.PI,
          offset = 0.948 * Math.cos(a),
          y = 0.333 + 0.943 * Math.sin(a),
          z = side * (1.106 - 0.425 * Math.sin(a))
        return axis ? [offset, y, tz + z] : [z, y, tz + offset]
      }
      for (let i = 0; i < 16; i++) {
        beam(metal, ...pos(i), ...pos(i + 1), 0.101)
        if (i > 2 && i < 14) {
          const [x, y, z] = pos(i)
          beam(sunlit, x, y, z, axis ? x : 0.633 * side, 1.389, axis ? tz + side * 0.633 : z, 0.039)
        }
      }
    }
  for (const [y, w] of [
    [1.465, 1.836],
    [2.602, 1.035],
    [4.381, 0.563],
  ]) {
    box(rail, 0, y, tz, w, 0.134, w)
    box(sunlit, 0, y + 0.096, tz, w + 0.055, 0.067, w + 0.055)
    box(metal, 0, y + 0.18, tz, w * 0.86, 0.116, w * 0.86)
    for (const s of [-1, 1])
      for (let i = -3; i <= 3; i++) {
        box('#ffe2a1', i * w * 0.116, y + 0.186, tz + s * w * 0.434, w * 0.051, 0.072, 0.022)
        box('#ffe2a1', s * w * 0.434, y + 0.186, tz + i * w * 0.116, 0.022, 0.072, w * 0.051)
      }
  }
  put('spire', metal, 0, 4.73, tz, 0.391, 0.388, 0.391)
  flag(0, 4.774, tz)
  // Haussmann blocks. Raised dormers, mansard roofs and iron balconies.
  function block(x, z, w, h, d) {
    box(limestone, x, h * 0.5, z, w, h, d)
    box('#fffae7', x, h, z, w + 0.071, 0.079, d + 0.08)
    put('hip', zinc, x, h + 0.19, z, w + 0.15, 0.38, d + 0.148)
    box('#6785a2', x, h + 0.395, z, w * 0.686, 0.057, d * 0.684)
    for (const side of [-1, 1]) {
      box('#b16e57', x + side * w * 0.274, h + 0.49, z, 0.124, 0.31, 0.162)
      for (let j = 0; j < 3; j++) {
        const xx = (j - 1) * w * 0.283,
          zz = (j - 1) * d * 0.277
        for (let a = 0.294; a < h - 0.039; a += 0.376) {
          box(blue, x + xx, a, z + side * d * 0.51, 0.145, 0.228, 0.029)
          box(blue, x + side * w * 0.505, a, z + zz, 0.026, 0.228, 0.146)
        }
        box('#d7def1', x + xx, h + 0.165, z + side * d * 0.465, 0.168, 0.218, 0.153)
        box(blue, x + xx, h + 0.165, z + side * d * 0.547, 0.113, 0.148, 0.029)
      }
    }
    for (const y of [0.498, h - 0.312]) {
      box(stone, x, y, z, w + 0.13, 0.082, d + 0.138)
      box('#2c3542', x, y + 0.068, z, w + 0.126, 0.042, d + 0.128)
    }
    for (let j = 0; j < 6; j++)
      box(
        j % 2 ? '#e24545' : '#fff7df',
        x + (w * (j - 2.5)) / 6,
        0.392,
        z + d * 0.52,
        w / 6,
        0.066,
        0.247,
        0,
        0.33,
      )
  }
  for (const [x, z, h] of [
    [-3.668, -1.588, 1.451],
    [-3.211, -0.47, 1.816],
    [-2.034, -2.899, 1.432],
    [-0.901, -3.86, 1.76],
    [0.276, -3.853, 1.399],
    [1.49, -3.582, 1.788],
    [2.696, -2.812, 1.56],
    [3.239, -1.695, 1.952],
    [3.803, -0.546, 1.15],
  ])
    block(x, z, 1.106, h, 1.013)
  // Forecourt and a low promenade on the opposite bank of the Seine.
  box('#ffdcad', 0, 0.037, 0.58, 9.52, 0.055, 1.41)
  for (const z of [1.315, 2.844]) {
    box(stone, 0, 0.081, z, z < 2 ? 9.813 : 8.526, 0.15, 0.142)
    box('#fff1cd', 0, 0.181, z, z < 2 ? 9.832 : 8.532, 0.073, 0.165)
    for (let i = -3; i <= 3; i++)
      if (i !== -3 && (z > 2 || Math.abs(i) > 1) && i !== 0)
        lamp(i * 1.167, z + (z < 2 ? -0.166 : 0.143), 0.47)
  }
  boat(0.34, 1.987, 1.39)
  boat(3.287, 1.896, 0.726)
  const bx = -3.162
  box(limestone, bx, 0.131, 2.083, 0.87, 0.179, 2.24)
  for (const s of [-1, 1]) {
    const x = bx + s * 0.407
    box('#344662', x, 0.26, 2.083, 0.064, 0.142, 2.222)
    box('#deb053', x, 0.355, 2.083, 0.09, 0.039, 2.23)
    for (const t of [-1, 1]) {
      const z = 2.083 + t * 1.028
      box(limestone, x, 0.353, z, 0.183, 0.737, 0.186)
      put('round', '#ffb737', x, 0.809, z, 0.213, 0.232, 0.213)
    }
    for (let j = 0; j < 12; j++) {
      const p = (n) => [
        x,
        -0.282 + 0.372 * Math.sin((n * Math.PI) / 12),
        2.083 + 0.853 * Math.cos((n * Math.PI) / 12),
      ]
      beam('#ffd392', ...p(j), ...p(j + 1), 0.096)
    }
  }
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.639
    for (const z of [3.495, 4.303]) {
      box('#466b40', x, 0.104, z, 0.57, 0.17, 0.203)
      box('#b5d54b', x, 0.197, z, 0.56, 0.062, 0.208)
    }
    if (i % 2 === 0) planeTree(x, 3.916, 0.689)
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++) planeTree(s * 2.091, 0.822 - j * 0.64, 0.787)
    for (let j = 0; j < 3; j++) planeTree(s * (2.688 + j * 0.836), 0.648, 0.699)
    for (const [x, z] of [
      [4.472, -0.193],
      [4.182, -1.72],
      [2.661, 3.401],
      [1.067, 4.537],
    ])
      planeTree(s * x, z, 0.657)
  }
  club(0, 0.445, 0, 0.694, 0.389)
  return finish()
}
