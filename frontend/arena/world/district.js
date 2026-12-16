import { workshop, random } from './model'
import { BufferGeometry, Float32BufferAttribute } from 'three'

export function plinth(put, turf = '#92c953', edge = '#4c9046', rock = '#99543d', trim = '#cb7950') {
  for (const [color, y, h, w] of [
    ['#543e79', -0.86, 0.14, 9.42],
    ['#9684ca', -0.756, 0.095, 9.72],
    [rock, -0.477, 0.48, 10],
    [trim, -0.3, 0.15, 10.15],
    [edge, -0.145, 0.22, 10.36],
    [turf, -0.038, 0.12, 10.4],
  ])
    put('disc', color, 0, y, 0, w, h, w)
}

export function court(box, x, z) {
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
}

// A true cut through the plinth. Each quay ends at the curve of the rim.
// The closed prism is wound clockwise when seen from above.
function bank(min, max) {
  const edge = (z) => Math.sqrt(Math.max(0, 5.19 ** 2 - z * z))
  const points = []
  for (const sign of [1, -1]) {
    const start = Math.asin((sign === 1 ? min : max) / 5.19)
    const end = Math.asin((sign === 1 ? max : min) / 5.19)
    for (let i = 0; i <= 32; i++) {
      const z = 5.19 * Math.sin(start + ((end - start) * i) / 32)
      points.push([sign * edge(z), z])
    }
  }
  const faces = []
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i],
      [u, v] = points[(i + 1) % points.length]
    for (const y of [0.5, -0.5]) {
      faces.push(0, y, (min + max) / 2, ...(y > 0 ? [u, y, v, x, y, z] : [x, y, z, u, y, v]))
    }
    faces.push(x, -0.5, z, x, 0.5, z, u, 0.5, v, x, -0.5, z, u, 0.5, v, u, -0.5, v)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(faces, 3))
  g.computeVertexNormals()
  return g
}

export function district(seed) {
  const { put, frame, finish } = workshop()
  const r = random(seed)
  const box = (...args) => put('block', ...args)
  const disc = (color, x, y, z, w, h, d = w) => put('drum', color, x, y, z, w, h, d)
  const crown = (...args) => put('leaf', ...args)
  function beam(color, x, y, z, u, v, t, size, depth = size) {
    const dx = u - x,
      dy = v - y,
      dz = t - z
    box(
      color,
      (x + u) / 2,
      (y + v) / 2,
      (t + z) / 2,
      size,
      Math.hypot(dx, dy, dz) + size * 0.24,
      depth,
      Math.atan2(dx, dz),
      Math.atan2(Math.hypot(dx, dz), dy),
    )
  }
  function planeTree(x, z, h = 0.8, tone = '#479f42') {
    box('#714438', x, h * 0.28, z, 0.105, h * 0.56, 0.105)
    crown(tone, x, h * 0.8, z, h * 0.78, h * 0.86, h * 0.74, r() * 2)
    crown('#94cd45', x - h * 0.13, h * 1.04, z + h * 0.07, h * 0.57, h * 0.53, h * 0.61)
  }
  function lamp(x, z, h = 0.78) {
    box('#2c3949', x, h * 0.45, z, 0.036, h * 0.9, 0.036)
    box('#2c3949', x, 0.105, z, 0.09, 0.18, 0.09)
    box('#ffefac', x, h, z, 0.129, 0.19, 0.129)
    put('spire', '#28374b', x, h + 0.14, z, 0.19, 0.105, 0.19)
  }
  function flag(x, y, z) {
    box('#485069', x, y + 0.35, z, 0.028, 0.7, 0.028)
    ;['#19479a', '#fff8ec', '#e12b44'].forEach((c, i) =>
      box(c, x + 0.078 + i * 0.146, y + 0.555, z, 0.15, 0.265, 0.045),
    )
  }
  // Coordinates here and in the city builders are in metres of model space.
  function river(lo, hi, grass, wall, water) {
    plinth(put, water, '#076ba1', wall, '#076ba1')
    for (const [a, b] of [
      [-5.19, lo],
      [hi, 5.19],
    ]) {
      const geom = bank(a, b)
      put(geom, wall, 0, 0.155, 0, 1, 0.29, 1)
      put(geom, grass, 0, 0.32, 0, 1, 0.065, 1)
    }
    frame(0, 0.33, 0)
    for (let i = 0; i < 60; i++) {
      const z = lo + 0.06 + r() * (hi - lo - 0.12)
      const x = (r() * 2 - 1) * Math.sqrt(4.93 ** 2 - z * z)
      box(i % 3 ? '#8ee3ec' : '#4197c5', x, -0.298, z, 0.1 + r() * 0.33, 0.009, 0.025)
    }
  }
  function boat(x, z, k = 1) {
    box('#18385e', x, -0.239, z, 1.31 * k, 0.13, 0.355 * k)
    box('#fff3d4', x, -0.159, z, 1.34 * k, 0.086, 0.371 * k)
    box('#286189', x, -0.059, z, 0.91 * k, 0.14, 0.29 * k)
    for (let i = -2; i <= 2; i++) box('#f6f1dc', x + i * 0.185 * k, -0.05, z, 0.038, 0.15, 0.308 * k)
    box('#fff5d8', x, 0.016, z, 1.01 * k, 0.056, 0.335 * k)
    box('#e45035', x + 0.27 * k, 0.064, z, 0.26 * k, 0.069, 0.29 * k)
  }
  function club(x, z, turn = 0, k = 1, altitude = 0) {
    frame(x, altitude, z, turn, undefined, k)
    court(box, 0, 0)
    frame()
  }
  return { put, finish, r, frame, box, disc, crown, beam, planeTree, lamp, flag, river, boat, club }
}
