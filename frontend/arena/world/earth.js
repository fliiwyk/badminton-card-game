import {
  CanvasTexture,
  Group,
  InstancedMesh,
  IcosahedronGeometry,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  MeshBasicMaterial,
  Vector3,
  SRGBColorSpace,
  SphereGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  DoubleSide,
} from 'three'
import land from './land.json'
import { direction, stops } from './stops'
import { random, workshop } from './model'

// Natural Earth 1:110m. Paint coast shelves and a separate, raised land shell
// in equirectangular coordinates. No tile server or large texture download.
function surfaces() {
  const w = 2048,
    h = 1024
  const shores = new Path2D()
  const wall = []
  for (const poly of land)
    for (const ring of poly) {
      let last
      for (const [lon, lat] of ring) {
        const x = ((lon + 180) * w) / 360,
          y = ((90 - lat) * h) / 180
        const v = new Vector3(...direction(lon, lat))
        if (!last) shores.moveTo(x, y)
        else {
          shores.lineTo(x, y)
          for (const [p, s] of [
            [last, 1.015],
            [v, 1.015],
            [last, 0.995],
            [last, 0.995],
            [v, 1.015],
            [v, 0.995],
          ])
            wall.push(p.x * s, p.y * s, p.z * s)
        }
        last = v
      }
      shores.closePath()
    }
  function paint(dry) {
    const el = document.createElement('canvas')
    el.width = w
    el.height = h
    const c = el.getContext('2d')
    const band = c.createLinearGradient(0, 0, 0, h)
    const colors = dry
      ? ['#ecfff7', '#b2df91', '#66ca87', '#a0d969', '#55b878', '#88cc72', '#d5efd2', '#efffff']
      : ['#7fdfea', '#499ede', '#228dd4', '#1d99db', '#1785cc', '#1c84cb', '#4aa0d2', '#89d1dd']
    colors.forEach((v, i) => band.addColorStop(i / (colors.length - 1), v))
    if (dry) {
      c.clip(shores, 'evenodd')
      c.fillStyle = band
      c.fillRect(0, 0, w, h)
      // Warm dry belts, snow and highlands are illustrative.
      for (const [x, y, a, b, color] of [
        [17, 23, 36, 13, '#f3d37e'],
        [46, 23, 29, 13, '#efca72'],
        [136, -25, 19, 15, '#edc981'],
        [95, 43, 32, 12, '#dcce70'],
        [-58, -7, 22, 23, '#2ba967'],
        [21, -2, 18, 16, '#20a373'],
        [85, 63, 60, 14, '#369e70'],
        [-110, 56, 35, 13, '#259469'],
        [-39, 74, 28, 21, '#ecffff'],
      ]) {
        c.save()
        c.translate(((x + 180) * w) / 360, ((90 - y) * h) / 180)
        c.scale((a * w) / 360, (b * h) / 180)
        const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
        g.addColorStop(0, color)
        g.addColorStop(0.52, color + 'e0')
        g.addColorStop(1, color + '00')
        c.fillStyle = g
        c.fillRect(-1, -1, 2, 2)
        c.restore()
      }
      c.strokeStyle = '#e7e79d'
      c.lineWidth = 3.8
      c.stroke(shores)
    } else {
      c.fillStyle = band
      c.fillRect(0, 0, w, h)
      c.lineJoin = 'round'
      for (const [width, col] of [
        [23, '#37dce637'],
        [13, '#56f1ed50'],
        [6, '#74f4ea99'],
        [2, '#cffefb'],
      ]) {
        c.strokeStyle = col
        c.lineWidth = width
        c.stroke(shores)
      }
      c.strokeStyle = '#d5faff32'
      c.lineWidth = 0.95
      c.beginPath()
      for (let i = 0; i < 24; i++) {
        c.moveTo((i * w) / 24, 0)
        c.lineTo((i * w) / 24, h)
      }
      for (let i = 1; i < 12; i++) {
        c.moveTo(0, (i * h) / 12)
        c.lineTo(w, (i * h) / 12)
      }
      c.stroke()
      const r = random(751)
      c.strokeStyle = '#d0ffff77'
      c.lineWidth = 1.5
      c.beginPath()
      for (let i = 0; i < 1200; i++) {
        const x = r() * w,
          y = r() * h
        c.moveTo(x, y)
        c.quadraticCurveTo(x + 2, y + 2, x + 4, y)
        c.quadraticCurveTo(x + 6, y + 2, x + 8, y)
      }
      c.stroke()
    }
    const texture = new CanvasTexture(el)
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 4
    return texture
  }
  const root = new Group()
  for (const dry of [false, true]) {
    const material = new MeshStandardMaterial({
      map: paint(dry),
      roughness: dry ? 0.94 : 0.49,
      alphaTest: dry ? 0.43 : 0,
    })
    const sphere = new Mesh(new SphereGeometry(dry ? 1.014 : 1, 128, 80), material)
    // Three’s seam starts at −X. Align Greenwich with +Z, as in direction().
    sphere.rotation.y = -Math.PI / 2
    root.add(sphere)
  }
  const edge = new BufferGeometry()
  edge.setAttribute('position', new Float32BufferAttribute(wall, 3))
  root.add(new Mesh(edge, new MeshBasicMaterial({ color: '#69bfa8', side: DoubleSide })))
  return root
}
export function globe() {
  const world = surfaces()
  const { frame, put, finish } = workshop()
  const r = random(189)
  const place = (x, y, k = 1.014, angle = 0) => {
    const p = new Vector3(...direction(x, y))
    frame(p.x * k, p.y * k, p.z * k, angle, p)
  }
  // Mountain ranges, in degrees along the course of the ridges.
  for (const [lon, lat, endX, endY, n, h] of [
    [3, 45, 15, 47, 7, 0.056],
    [14, 60, 19, 68, 6, 0.05],
    [-8, 30, 7, 35, 8, 0.048],
    [-122, 56, -105, 34, 11, 0.074],
    [-77, 6, -70, -49, 17, 0.084],
    [69, 35, 96, 29, 14, 0.084],
    [35, 43, 49, 42, 6, 0.06],
    [55, 52, 61, 65, 6, 0.047],
    [26, -26, 34, -8, 6, 0.05],
    [138, -27, 146, -35, 5, 0.05],
    [108, 56, 130, 50, 8, 0.06],
  ]) {
    for (let i = 0; i < n; i++) {
      const t = i / n,
        size = h * (0.55 + r() * 0.65)
      place(lon + (endX - lon) * t, lat + (endY - lat) * t + 2 * r() - 1, 1.009, r())
      put(
        'rock',
        lat < 40 && lon < 20 ? '#af855f' : '#65867f',
        0,
        size * 0.47,
        0,
        size * 1.6,
        size,
        size * 1.5,
      )
      if (size > 0.043) put('rock', '#fff9ec', 0, size * 0.82, 0, size * 0.72, size * 0.41, size * 0.69)
    }
  }
  for (const [x, y, dx, dy] of [
    [21, 52, 11, 5],
    [42, 59, 12, 8],
    [91, 60, 30, 6],
    [114, 29, 5, 6],
    [24, 3, 9, 10],
    [11, 8, 7, 4],
    [33, -15, 6, 9],
    [-55, -9, 12, 12],
    [-91, 54, 24, 8],
    [-90, 36, 6, 5],
    [91, 19, 8, 4],
    [145, -29, 6, 6],
  ]) {
    for (let i = 0; i < 18; i++) {
      place(x + (r() * 2 - 1) * dx, y + (r() * 2 - 1) * dy)
      const size = 0.017 + r() * 0.018
      put('pine', i % 3 ? '#1f8860' : '#2e9f56', 0, size * 0.42, 0, size * 0.82, size, size * 0.82)
    }
  }
  for (const [x, y] of [
    [8, 51],
    [-2, 54],
    [30, 31],
    [77, 21],
    [-74, 40],
    [-50, -21],
    [152, -32],
    [8, 37],
    [34, -25],
    [118, 32],
    [100, 13],
    [139, 36],
  ]) {
    place(x, y)
    for (let i = 0; i < 4; i++) {
      const h = 0.025 + r() * 0.055
      put(
        'block',
        i % 2 ? '#ffebc5' : '#e3f3ff',
        i * 0.018 - 0.022,
        h * 0.44,
        (i % 2) * 0.02,
        0.018,
        h,
        0.017,
      )
      put(
        'block',
        i % 2 ? '#e76039' : '#256493',
        i * 0.018 - 0.022,
        h * 0.94,
        (i % 2) * 0.02,
        0.018,
        0.006,
        0.017,
      )
    }
  }
  for (const [x, y] of [
    [-45, 24],
    [-20, 6],
    [-60, 43],
    [-32, 57],
    [68, -12],
    [158, 21],
    [59, 8],
    [-5, -38],
    [33, 70],
    [-122, -18],
    [-35, -16],
    [86, -35],
    [-148, 26],
    [80, 73],
    [157, 47],
  ]) {
    place(x, y, 1.052)
    for (const [u, v, w, h] of [
      [-0.058, 0, 0.08, 0.05],
      [0, 0.025, 0.104, 0.074],
      [0.053, 0, 0.091, 0.073],
      [0.017, -0.019, 0.15, 0.046],
    ])
      put('round', '#fffdf3', u, v, r() * 0.022, w, h, 0.076)
  }
  world.add(finish())
  const route = []
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1],
      b = stops[i]
    const from = new Vector3(...direction(a.lon, a.lat)),
      to = new Vector3(...direction(b.lon, b.lat))
    const height = from.angleTo(to) * 0.132
    const path = (t) =>
      from
        .clone()
        .lerp(to, t)
        .normalize()
        .multiplyScalar(1.034 + height * Math.sin(Math.PI * t))
    const n = Math.max(2, Math.round(from.angleTo(to) * 23))
    const pipe = new InstancedMesh(
      new IcosahedronGeometry(0.009, 1),
      new MeshBasicMaterial({ color: '#ffeaac' }),
      n,
    )
    for (let j = 0; j < n; j++) pipe.setMatrixAt(j, new Matrix4().makeTranslation(path((j + 0.5) / n)))
    world.add(pipe)
    route.push(pipe)
  }
  return { world, route }
}
