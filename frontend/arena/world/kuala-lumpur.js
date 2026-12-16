import { district, plinth } from './district'

export function kualaLumpur() {
  const { put, box, beam, disc, crown, club, r, finish } = district(50088)
  plinth(put, '#81ce73', '#298877', '#32506b', '#369895')
  const silver = '#d4ecf7',
    steel = '#7793b3',
    blue = '#2775a0',
    glass = '#174a6c',
    mint = '#5bc9db'
  // KLCC park, water terraces and raised footpath.
  disc('#8ce8ce', -0.22, 0.061, 0.274, 8.48, 0.064, 3.512)
  disc('#177da3', -0.22, 0.105, 0.274, 8.226, 0.075, 3.263)
  disc('#27cddd', -0.22, 0.154, 0.274, 7.901, 0.04, 3.002)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 21; i++) {
      const t = r() * 2 * Math.PI,
        k = Math.sqrt(r())
      box(
        '#9effea',
        s * 1.944 + 1.388 * k * Math.cos(t),
        0.18,
        0.341 + 0.872 * k * Math.sin(t),
        0.118 + r() * 0.181,
        0.009,
        0.025,
      )
    }
    const x = s * 2.554
    disc('#daf6e7', x, 0.199, 0.481, 0.92, 0.05, 0.665)
    disc('#24608f', x, 0.224, 0.481, 0.816, 0.05, 0.58)
    for (let i = -2; i <= 2; i++) {
      const h = 0.676 - Math.abs(i) * 0.198
      disc(i % 2 ? '#76ecff' : '#dffffe', x + i * 0.125, 0.22 + h / 2, 0.482, 0.065, h)
      crown('#e8fff7', x + i * 0.125, 0.257 + h, 0.482, 0.07, 0.111, 0.065)
    }
  }
  for (let i = 0; i < 9; i++) box('#f2e7bd', 0, 0.19, -0.258 + 0.238 * i, 1.22, 0.076, 0.212)
  // Two offset squares at every tier give each tower its eight-point plan.
  const back = -1.574
  function tier(x, y, w, h, tone) {
    for (const angle of [0, Math.PI / 4]) box(tone, x, y, back, w, h, w, angle)
  }
  for (const s of [-1, 1]) {
    const x = s * 1.021
    disc(steel, x, 0.108, back, 1.788, 0.201)
    disc(silver, x, 0.245, back, 1.665, 0.127)
    for (const [a, b, w, rows] of [
      [0.28, 1.133, 1.144, 5],
      [1.13, 2.52, 1, 8],
      [2.52, 3.53, 0.825, 6],
      [3.53, 4.114, 0.638, 4],
      [4.11, 4.498, 0.441, 3],
    ]) {
      tier(x, (a + b) / 2, w, b - a, blue)
      for (let j = 1; j <= rows; j++)
        tier(x, a + (j * (b - a)) / rows, w + 0.038, j === rows ? 0.098 : 0.051, silver)
      for (let i = 0; i < 8; i++) {
        const yaw = ((i + 0.5) * Math.PI) / 4
        disc(
          '#a6d9e7',
          x + Math.sin(yaw) * w * 0.563,
          (a + b) / 2,
          back + Math.cos(yaw) * w * 0.563,
          0.078,
          b - a,
        )
      }
    }
    for (let j = 0; j < 4; j++)
      disc(j % 2 ? steel : silver, x, 4.562 + j * 0.103, back, 0.447 - 0.078 * j, 0.109)
    put('pine', silver, x, 5.06, back, 0.192, 0.518, 0.192)
    disc('#dfecfb', x, 5.363, back, 0.047, 0.35)
    crown('#ff8341', x, 5.554, back, 0.097, 0.083, 0.097)
    for (const z of [-0.114, 0.114])
      beam(silver, s * 0.94, 1.181, back + z, s * 0.032, 2.149, back + z, 0.088)
  }
  box(glass, 0, 2.234, back, 1.573, 0.316, 0.399)
  for (const y of [2.089, 2.233, 2.401]) box(silver, 0, y, back, 1.624, 0.06, 0.469)
  for (let i = -4; i <= 4; i++) box(steel, i * 0.153, 2.237, back, 0.03, 0.325, 0.425)
  // A separate communications mast and a stepped skyline, kept below the skybridge.
  const mx = -3.535,
    mz = -1.417
  put('cone', silver, mx, 1.188, mz, 0.375, 2.315, 0.375)
  put('cone', '#dedbee', mx, 2.329, mz, 0.482, 0.36, 0.482)
  for (const [y, w, h, c] of [
    [2.462, 0.667, 0.111, steel],
    [2.583, 0.813, 0.174, silver],
    [2.728, 0.824, 0.154, glass],
    [2.84, 0.878, 0.088, silver],
    [2.957, 0.477, 0.168, blue],
    [3.066, 0.342, 0.118, silver],
  ])
    disc(c, mx, y, mz, w, h)
  for (let i = 0; i < 7; i++)
    disc(i % 2 ? '#e65335' : '#fff4de', mx, 3.151 + i * 0.114, mz, 0.109 - i * 0.011, 0.119)
  function office(x, z, w, d, h, c) {
    box(c, x, h / 2, z, w, h, d)
    box(steel, x, h + 0.037, z, w + 0.055, 0.087, d + 0.056)
    box(silver, x, h + 0.146, z, w * 0.64, 0.168, d * 0.614)
    for (let i = 0.171; i < h; i += 0.237) box('#4596b6', x, i, z, w + 0.013, 0.065, d + 0.016)
    for (const s of [-1, 1]) {
      box(mint, x + s * w * 0.462, h * 0.5, z, w * 0.107, h, d + 0.058)
      if (h > 1.3) box(silver, x + s * 0.125, h * 0.57, z, 0.043, h * 0.858, d + 0.049)
    }
  }
  for (const row of [
    [-2.565, -2.253, 0.725, 0.75, 1.644, glass],
    [-2.975, -2.903, 0.59, 0.56, 1.264, blue],
    [-1.714, -3.568, 0.916, 0.823, 2.158, glass],
    [-0.65, -3.852, 0.831, 0.868, 1.215, blue],
    [0.354, -4.107, 0.821, 0.768, 1.421, glass],
    [1.53, -3.78, 0.78, 0.831, 1.616, blue],
    [2.608, -3.176, 0.862, 0.754, 2.767, glass],
    [3.622, -2.238, 0.826, 0.918, 2.171, blue],
    [2.823, -1.774, 0.682, 0.883, 1.315, glass],
    [4.123, -1.009, 0.75, 0.713, 1.177, blue],
  ])
    office(...row)
  // Rain trees and the tournament seating in the park.
  function rainTree(x, z, h) {
    disc('#4f392e', x, h * 0.303, z, 0.129, h * 0.604)
    for (let i = 0; i < 3; i++) {
      const a = i * 2.094
      crown(
        ['#08715c', '#27a769', '#02785d'][i],
        x + Math.sin(a) * h * 0.279,
        h * 0.633,
        z + Math.cos(a) * h * 0.276,
        h * 0.717,
        h * 0.658,
        h * 0.721,
      )
    }
    crown('#74c638', x, h * 0.879, z, h * 0.776, h * 0.553, h * 0.721)
  }
  for (let j = 0; j < 45; j++) {
    const t = (j * Math.PI * 2) / 45,
      x = 4.704 * Math.sin(t),
      z = 4.704 * Math.cos(t)
    if (z < -0.7 && Math.abs(x) < 4.378) continue
    rainTree(x, z, (z > 3.54 ? 0.371 : 0.613) + r() * 0.314)
  }
  for (const s of [-1, 1]) {
    for (const [x, z] of [
      [3.744, 1.367],
      [2.991, 2.936],
      [3.427, 2.179],
      [2.12, -0.88],
      [2.566, -0.716],
      [3.467, -0.615],
    ])
      rainTree(x * s, z, 0.77 + r() * 0.36)
    for (let j = 0; j < 3; j++) {
      const x = s * (2.03 + j * 0.181)
      box('#3c465f', x, 0.146 + j * 0.063, 2.478, 0.194, 0.256 + 0.126 * j, 1.725)
      for (let i = -3; i <= 3; i++)
        box(j % 2 ? '#f8f3dc' : '#fead37', x, 0.323 + j * 0.126, 2.478 + 0.241 * i, 0.147, 0.102, 0.202)
    }
    for (const z of [1.672, 3.27]) box(steel, s * 2.476, 0.653, z, 0.057, 1.253, 0.057)
    box('#5644a3', s * 2.237, 1.245, 2.469, 0.711, 0.086, 1.949, 0, 0, s * 0.175)
    box('#ffd85e', s * 1.907, 1.181, 2.469, 0.068, 0.096, 1.972)
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const z = 1.675 + i * 0.377
      box('#7963c8', s * 2.235, 1.311, z, 0.716, 0.036, 0.051, 0, 0, s * 0.175)
    }
    for (const z of [-1.12, -0.471, 0.178, 0.827, 1.476]) {
      disc('#064e78', s * 0.626, 0.218, z, 0.07, 0.372)
      disc('#fff6b8', s * 0.626, 0.433, z, 0.093, 0.132)
    }
  }
  club(0, 2.479, 0, 0.931, 0.053)
  return finish()
}
