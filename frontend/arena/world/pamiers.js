import { workshop, random } from './model'

// A miniature on a 10.4 m plinth. The canal separates the brick centre
// from the club. The arcade looks across the water towards the court.
export function pamiers() {
  const { put, finish } = workshop()
  const r = random(9715)
  const box = (...v) => put('block', ...v)
  const cream = '#ffe5bc',
    brick = '#cf6144',
    tile = '#d34828',
    glass = '#214667',
    stone = '#edbe80'
  for (const [color, y, h, w] of [
    ['#543e79', -0.86, 0.14, 9.42],
    ['#9684ca', -0.756, 0.095, 9.72],
    ['#99543d', -0.477, 0.48, 10],
    ['#cb7950', -0.3, 0.15, 10.15],
    ['#4c9046', -0.145, 0.22, 10.36],
    ['#92c953', -0.038, 0.12, 10.4],
  ])
    put('disc', color, 0, y, 0, w, h, w)
  function tree(x, z, h = 0.48) {
    if (Math.hypot(x, z) > 5.02) return
    box('#7f5039', x, h * 0.25, z, 0.095, h * 0.5, 0.095)
    if (r() < 0.48) {
      put('pine', '#197957', x, h * 0.63, z, h * 0.67, h * 0.97, h * 0.67)
      put('pine', '#2ca866', x, h * 0.93, z, h * 0.53, h * 0.8, h * 0.53)
    } else {
      put('leaf', r() > 0.5 ? '#56ab38' : '#277d42', x, h * 0.74, z, h * 0.88, h, h * 0.91)
      put('leaf', '#93cc40', x - h * 0.11, h * 0.98, z - h * 0.13, h * 0.68, h * 0.62, h * 0.67)
    }
  }
  for (const [x, z, h] of [
    [-3.48, -2.61, 1.35],
    [-2.48, -3.53, 2.1],
    [-1.28, -3.73, 1.43],
    [-0.1, -3.88, 2.67],
    [1.04, -3.56, 2.06],
    [2.12, -3.14, 1.73],
    [2.95, -2.9, 1.26],
  ]) {
    put('rock', '#567d7f', x, h * 0.46, z, h * 1.22, h, h * 1.06, 0.22)
    put('rock', '#fff7ef', x, h * 0.86, z, h * 0.52, h * 0.39, h * 0.46, 0.22)
  }
  for (let i = 0; i < 38; i++) tree(-4.1 + r() * 7.45, -2 - r() * 0.99, 0.28 + r() * 0.49)
  function house(x, z, w, h, d) {
    const wall = [cream, '#fdb673', '#ffcc96', '#ef9163'][Math.floor(r() * 4)]
    box(wall, x, h * 0.5, z, w, h, d)
    box('#914431', x, h, z, w + 0.07, 0.05, d + 0.06)
    put('roof', r() > 0.55 ? tile : '#ee643b', x, h + w * 0.19, z, w + 0.13, w * 0.4, d + 0.13)
    box('#ffd2a3', x + w * 0.27, h + w * 0.3, z - 0.13, 0.105, 0.27, 0.12)
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1
      box('#924d38', x, 0.138, z + side * d * 0.502, 0.115, 0.23, 0.034)
      for (let j = 0; j < 2; j++) {
        const u = (j ? 1 : -1) * 0.243
        box(glass, x + w * u, h * 0.68, z + side * d * 0.505, 0.094, 0.12, 0.028)
        box(glass, x + side * w * 0.505, h * 0.64, z + d * u, 0.03, 0.13, 0.115)
        box('#fff4d8', x + w * u, h * 0.68 - 0.075, z + side * d * 0.51, 0.12, 0.03, 0.038)
      }
    }
  }
  const water = (x) => 0.33 - 0.124 * x - 0.068 * x * x + 0.19 * Math.sin(1.6 * x)
  for (let i = 0; i <= 100; i++) {
    const x = -5.15 + i * 0.103,
      z = water(x),
      yaw = -Math.atan((water(x + 0.01) - z) * 100)
    if (Math.hypot(x, z) > 5.13) continue
    box('#d7af79', x, 0.028, z, 0.19, 0.04, 1.15, yaw)
    box('#098ca7', x, 0.052, z, 0.18, 0.04, 0.86, yaw)
    box('#29d4db', x, 0.075, z, 0.18, 0.026, 0.697, yaw)
    if (i % 3 === 0) box('#9bfbef', x, 0.092, z + (r() - 0.5) * 0.51, 0.1 + r() * 0.2, 0.008, 0.025, yaw)
  }
  function bridge(x) {
    const z = water(x)
    box(cream, x, 0.185, z, 0.54, 0.145, 1.48)
    for (const side of [-0.24, 0.24]) {
      box('#bb8358', x + side, 0.303, z, 0.054, 0.15, 1.51)
      box('#fff4d9', x + side, 0.384, z, 0.08, 0.04, 1.55)
      for (const j of [-0.6, 0.6]) box('#bc7e55', x + side, 0.17, z + j, 0.105, 0.34, 0.22)
    }
    for (const j of [-1, 1]) box('#ffdd9c', x, 0.133, z + 0.85 * j, 0.52, 0.11, 0.4, 0, j * 0.38)
  }
  bridge(-1.35)
  bridge(3.43)
  for (const [x, z, w, h, d] of [
    [-3.95, -1, 0.71, 0.56, 0.67],
    [-3.14, -1.23, 0.69, 0.79, 0.71],
    [-2.42, -0.8, 0.61, 0.52, 0.64],
    [-2.67, -1.9, 0.7, 0.62, 0.56],
    [0.74, -1.35, 0.61, 0.72, 0.72],
    [1.62, -1.17, 0.77, 0.94, 0.9],
    [2.5, -1.64, 0.74, 0.62, 0.73],
    [3.32, -2.1, 0.68, 0.75, 0.73],
    [-3.82, 1.39, 0.76, 0.81, 0.82],
    [-2.95, 1.51, 0.75, 0.65, 0.79],
    [-2.15, 1.81, 0.61, 0.81, 0.67],
    [-3.19, 2.54, 0.71, 0.83, 0.73],
    [-2.37, 2.95, 0.71, 0.66, 0.72],
    [-1.5, 3.54, 0.65, 0.72, 0.71],
    [-0.7, 3.68, 0.74, 0.49, 0.7],
    [0.17, 4.07, 0.75, 0.65, 0.75],
    [1.04, 3.98, 0.65, 0.72, 0.68],
  ]) {
    house(x, z, w, h, d)
  }
  // Saint-Antonin — square brick body, pale cornices, octagonal bell stages.
  box('#e7c186', -0.74, 0.049, -1.14, 2.25, 0.075, 1.89)
  box(brick, -0.46, 0.665, -1.37, 1.5, 1.28, 1.32)
  put('roof', '#a33b2a', -0.45, 1.53, -1.37, 1.55, 0.56, 1.73, Math.PI / 2)
  for (let i = 0; i < 4; i++) {
    const x = -0.99 + i * 0.38
    box(stone, x, 0.58, -0.66, 0.08, 1.13, 0.18)
    box(glass, x + 0.15, 0.89, -0.699, 0.095, 0.43, 0.037)
  }
  const tx = -1.22,
    tz = -0.85
  box('#cc593b', tx, 1.03, tz, 0.93, 2.02, 0.91)
  for (const y of [0.36, 1.12, 1.87, 2.05]) box(stone, tx, y, tz, 0.99, 0.065, 0.97)
  box('#602b26', tx, 0.4, tz + 0.46, 0.27, 0.56, 0.04)
  for (let k = 0; k < 2; k++) {
    const y = 2.37 + k * 0.54,
      w = 1 - k * 0.11
    put('bell', brick, tx, y, tz, w, 0.56, w, Math.PI / 8)
    put('bell', cream, tx, y + 0.273, tz, w + 0.08, 0.087, w + 0.08, Math.PI / 8)
    for (let n = 0; n < 8; n++) {
      const a = (n * Math.PI) / 4
      for (const side of [-0.077, 0.077]) {
        const u = tx + Math.sin(a) * w * 0.456 + side * Math.cos(a),
          v = tz + Math.cos(a) * w * 0.456 - side * Math.sin(a)
        box('#522738', u, y, v, 0.095, 0.3, 0.029, a)
        put('roof', '#572233', u, y + 0.18, v, 0.1, 0.087, 0.033, a)
      }
    }
  }
  put('pine', '#3f5871', tx, 3.425, tz, 0.83, 0.52, 0.83, Math.PI / 8)
  box('#513a42', tx, 3.78, tz, 0.04, 0.32, 0.04)
  box('#513a42', tx, 3.83, tz, 0.24, 0.04, 0.04)
  put('disc', cream, tx, 1.5, tz + 0.465, 0.43, 0.034, 0.43, 0, Math.PI / 2)
  box('#633744', tx, 1.556, tz + 0.49, 0.033, 0.15, 0.02)
  box('#633744', tx + 0.052, 1.47, tz + 0.49, 0.156, 0.033, 0.02, 0, 0, -0.45)
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * 2 * Math.PI
    const x = 4.62 * Math.cos(a),
      z = 4.62 * Math.sin(a)
    if (z < -2.1 || Math.abs(z - water(x)) < 0.8) continue
    tree(x, z, 0.35 + r() * 0.48)
  }
  for (const [x, z] of [
    [-3.38, -0.3],
    [-0.83, 1.38],
    [-1.47, 2.29],
    [-1.05, 2.83],
    [2.52, 3.5],
    [3.92, 0.52],
    [1.98, 0.12],
    [0.75, 0.067],
    [-4.3, 1.87],
    [3.97, 1.26],
  ])
    tree(x, z, 0.54)
  // The miniature public court marks where the tour begins.
  const x = 1.35,
    z = 1.83
  box('#ffe3af', x, 0.084, z, 4.07, 0.129, 2.39)
  box('#6e47bc', x, 0.174, z, 3.91, 0.094, 2.23)
  box('#008972', x, 0.223, z, 3.47, 0.035, 1.83)
  box('#19b286', x, 0.247, z, 3.16, 0.025, 1.52)
  for (const d of [-1, 1]) {
    for (const u of [0.55, 1.43, 1.62]) box('#fff7e7', x + u * d, 0.269, z, 0.032, 0.018, 1.64)
    for (const v of [0.67, 0.81]) box('#fff7e7', x, 0.269, z + d * v, 3.25, 0.018, 0.028)
    box('#fff7e7', x + d * 1.06, 0.269, z, 1.08, 0.018, 0.026)
    box('#ffad35', x, 0.493, z + d * 0.91, 0.06, 0.52, 0.06)
  }
  box('#234058', x, 0.56, z, 0.026, 0.29, 1.83)
  box('#fffaf1', x, 0.719, z, 0.044, 0.052, 1.86)
  for (let i = 0; i < 3; i++) {
    box('#fffce9', -1.26, 0.067, 1.53 + i * 0.36, 0.55, 0.055, 0.29)
  }
  for (const xp of [3.23, -0.52]) {
    box('#304664', xp, 0.751, 0.76, 0.052, 1.25, 0.052)
    box('#27304c', xp, 1.42, 0.76, 0.53, 0.26, 0.1)
    for (let i = -1; i <= 1; i++) box('#fff2c0', xp + i * 0.16, 1.42, 0.82, 0.133, 0.18, 0.036)
  }
  return finish()
}
