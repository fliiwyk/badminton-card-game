import * as T from 'three'
import { random } from '../arena/world/model'
import { buildBird } from '../arena/review-bird'

const { sin, cos, PI } = Math
function painting(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return canvas.getContext('2d')
}
function texture(ctx) {
  const map = new T.CanvasTexture(ctx.canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  return map
}
function wash(c, x, y, rx, ry, c0, c1) {
  c.save()
  c.translate(x, y)
  c.scale(rx, ry)
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  g.addColorStop(0, c0)
  g.addColorStop(1, c1)
  c.fillStyle = g
  c.fillRect(-1, -1, 2, 2)
  c.restore()
}
function stroke(c, x, y, a, b, w, col) {
  c.strokeStyle = col
  c.lineWidth = w
  c.beginPath()
  c.moveTo(x, y)
  c.lineTo(a, b)
  c.stroke()
}

// Out-of-focus stands, lamps and court reflections behind the macro action.
// Paint the far field once. A slight pan compensates the camera's tracking.
export function stadium() {
  const c = painting(2560, 1440),
    r = random(42)
  const g = c.createLinearGradient(0, 0, 0, 1440)
  ;['#070822', '#251453', '#5747b0', '#1b2451', '#070a1d'].forEach((col, i) => g.addColorStop(i * 0.25, col))
  c.fillStyle = g
  c.fillRect(0, 0, 2560, 1440)
  for (let i = 0; i < 18; i++) {
    const y = 697 + i * 18
    c.fillStyle = i % 3 ? '#1a143d' : '#191534'
    c.fillRect(0, y, 2560, 20)
    for (let j = 0; j < 90; j++) {
      const x = j * 29 + (i % 2) * 13
      if (j % 13 === 0) continue
      c.fillStyle = r() < 0.2 ? '#564a8c' : '#262053'
      c.fillRect(x, y, 21, 14)
    }
  }
  for (const side of [1, -1]) {
    c.save()
    c.translate(1280, 0)
    c.scale(side, 1)
    for (let j = 0; j < 3; j++) {
      const x = 692 + j * 352,
        y = 663 - j * 72
      stroke(c, x, y, x, 938, 16, '#292450')
      stroke(c, x - 176, y + 36, x + 174, y - 36, 40, '#211d4d')
      for (let k = -4; k <= 4; k++) {
        const u = x + k * 39
        stroke(c, u - 14, y - k * 8, u + 14, y - k * 8, 6, '#a18dfd')
      }
    }
    for (let j = 0; j < 4; j++) stroke(c, 44 + j * 320, 0, 683 + j * 310, 625, 12, '#16123d')
    for (let j = 0; j < 2; j++) {
      const x = 734 + j * 420,
        y = 364 - j * 133
      c.save()
      c.translate(x, y)
      c.rotate(-0.27)
      for (let i = -1; i <= 1; i++) stroke(c, -169, 27 * i, 169, 27 * i, 34, '#22284e')
      for (let i = -4; i <= 4; i++)
        for (let row = -1; row <= 1; row++) {
          const u = i * 36,
            v = row * 28
          c.fillStyle = '#f7f9ff'
          c.beginPath()
          c.arc(u, v, 12, 0, 2 * PI)
          c.fill()
          wash(c, u, v, 38, 38, '#b3baffb0', '#959bff00')
        }
      c.restore()
      wash(c, x, y, 516, 280, '#769fffad', '#5549fb00')
      for (let i = -1; i <= 1; i++) {
        const end = x - 570 + i * 193
        c.beginPath()
        c.moveTo(x - 71 + i * 109, y)
        c.lineTo(x + 7 + i * 109, y)
        c.lineTo(end + 355, 1100)
        c.lineTo(end - 166, 1100)
        c.closePath()
        const v = c.createLinearGradient(0, y, 0, 1051)
        v.addColorStop(0, '#e5e1ff38')
        v.addColorStop(1, '#7764f900')
        c.fillStyle = v
        c.fill()
      }
    }
    for (let i = 0; i < 94; i++) {
      const x = r() * 1280,
        y = 731 + r() * 226
      wash(c, x, y, 9, 9, i % 4 ? '#b39aff9c' : '#ffe6cfc9', '#ab92ff00')
    }
    stroke(c, 0, 988, 1280, 988, 36, '#100d29')
    stroke(c, 0, 980, 1280, 980, 3, '#bdb4ff')
    c.restore()
  }
  const floor = c.createLinearGradient(0, 1007, 0, 1440)
  floor.addColorStop(0, '#172c53')
  floor.addColorStop(1, '#08132f')
  c.fillStyle = floor
  c.fillRect(0, 1006, 2560, 434)
  for (let i = -1; i <= 1; i++)
    for (const w of [355, 416]) stroke(c, 1280 + i * w, 1006, 1280 + i * w * 4.3, 1440, 9, '#817eda60')
  for (const y of [1061, 1175, 1327]) stroke(c, 0, y, 2560, y, 6, '#6474bc61')
  for (const x of [287, 487, 1854, 2205]) wash(c, x, 1070, 143, 562, '#7377f557', '#4658c900')
  wash(c, 1280, 607, 1080, 795, '#241050ec', '#10092822')
  wash(c, 1280, 983, 1124, 302, '#5229bb80', '#1a184000')
  const result = painting(2560, 1440)
  result.filter = 'blur(8px)'
  result.drawImage(c.canvas, 0, 0)
  result.filter = 'none'
  wash(result, 1280, 650, 1606, 992, '#09042f00', '#03061968')
  return texture(result)
}

function oak() {
  const w = 2048,
    h = 2048,
    c = painting(w, h),
    image = c.createImageData(w, h),
    r = random(917)
  const field = Float32Array.from({ length: 65536 }, () => r() - 0.5)
  function noise(x, y) {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = x - i,
      v = y - j
    const a = (p, q) => field[(p & 255) + (q & 255) * 256]
    return ((1 - u) * a(i, j) + u * a(i + 1, j)) * (1 - v) + ((1 - u) * a(i, j + 1) + u * a(i + 1, j + 1)) * v
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const k = y % 512,
        p = 4 * (x + y * w),
        u = x / 240,
        v = y / 92
      const f = y + noise(u, v * 0.7) * 10 + 12 * sin(0.86 * u + v * 0.45) + noise(x / 473, y / 52) * 12
      const t = f * 0.592 + noise(x / 111, f / 16) * 3
      const pore = noise(x / 21, f / 1.53)
      const z =
        (1 +
          0.09 * sin(t) +
          0.038 * sin(t * 3) +
          0.19 * noise(u, f / 49) +
          0.124 * noise(x / 531, f / 5) +
          0.22 * pore +
          0.069 * (r() - 0.5) -
          0.08 * (pore > 0.29) +
          0.056 * Math.floor(y / 512)) *
        (k < 2 ? 0.54 : k < 4 ? 1.09 : 1)
      image.data[p] = 161 * z
      image.data[p + 1] = 95 * z
      image.data[p + 2] = 57 * z
      image.data[p + 3] = 255
    }
  c.putImageData(image, 0, 0)
  return texture(c)
}

export function mesh(parent, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m)
  o.position.set(x, y, z)
  o.castShadow = true
  o.receiveShadow = true
  parent.add(o)
  return o
}
export function desktop() {
  const group = new T.Group()
  const mat = (color, roughness = 0.55, metalness = 0) =>
    new T.MeshStandardMaterial({ color, roughness, metalness })
  const wood = oak()
  const board = mesh(
    group,
    new T.PlaneGeometry(0.495, 0.495),
    new T.MeshStandardMaterial({ map: wood, roughness: 0.54, bumpMap: wood, bumpScale: 0.00012 }),
  )
  board.rotation.z = -0.231
  // A bar of soft light from the left passes between two window mullions.
  const c = painting(1200, 1200)
  c.translate(600, 600)
  c.rotate(-0.58)
  const g = c.createLinearGradient(-480, 0, 500, 0)
  ;[
    [0, 0.67],
    [0.13, 0.53],
    [0.17, 0.23],
    [0.21, 0],
    [0.621, 0],
    [0.67, 0.51],
    [0.72, 0.56],
    [0.76, 0.13],
    [0.93, 0.23],
    [1, 0.67],
  ].forEach(([x, a]) => g.addColorStop(x, 'rgba(23,11,45,' + a + ')'))
  c.fillStyle = g
  c.fillRect(-1000, -1000, 2000, 2000)
  const shade = mesh(
    group,
    new T.PlaneGeometry(0.43, 0.43),
    new T.MeshBasicMaterial({ map: texture(c), transparent: true, depthWrite: false }),
    0,
    0,
    0.000025,
  )
  shade.castShadow = false
  const pen = new T.Group()
  pen.rotation.z = -0.42
  pen.position.set(0.055, -0.032, 0.00365)
  group.add(pen)
  const part = (material, a, b, y, h, n = 32) => mesh(pen, new T.CylinderGeometry(a, b, h, n), material, 0, y)
  part(mat('#ed9831'), 0.0036, 0.0036, 0, 0.105, 6)
  part(mat('#ffdac0'), 0.00076, 0.00359, 0.0583, 0.0117, 6)
  part(mat('#24223d'), 0.00004, 0.00084, 0.0654, 0.00286, 12)
  const brass = mat('#d7a674', 0.32, 0.29)
  part(brass, 0.0036, 0.0036, -0.0576, 0.012)
  for (let j = 0; j < 3; j++) part(mat('#835033'), 0.00364, 0.00364, -0.054 - j * 0.0036, 0.00054)
  part(mat('#d56661'), 0.00328, 0.0033, -0.067, 0.0086)
  const shuttle = buildBird(null)
  shuttle.position.set(-0.068, 0.022, 0.013)
  shuttle.rotation.set(0.25, 0, 0.82, 'ZXY')
  shuttle.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true
      o.receiveShadow = true
    }
  })
  group.add(shuttle)
  return group
}
