import { diameter, thickness } from './toss-scene.js'

const pi = Math.PI
const circle = 2 * pi
const radius = 240
const materials = [
  ['#cf9bff', '#914aec', '#5927b6', '#351171', '#1d0b48'],
  ['#ffd193', '#ff912f', '#dc500f', '#942810', '#561508'],
]

function ramp(gradient, colors) {
  colors.forEach((value, i) => gradient.addColorStop(i / (colors.length - 1), value))
  return gradient
}

function disc(ctx, r, color) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, circle)
  ctx.fill()
}

// Reuse the silhouette from the actual card back, including its five feathers.
function shuttle(ctx, metal, shadow) {
  const paths = [...document.querySelectorAll('#bc-crest path')].map(
    (path) => new Path2D(path.getAttribute('d')),
  )
  ctx.save()
  ctx.rotate(0.7)
  ctx.translate(0, 15)
  ctx.scale(1.48, 1.48)
  for (const [i, path] of paths.entries()) {
    ctx.fillStyle = i === 4 ? shadow : metal
    ctx.fill(path)
  }
  ctx.restore()
}

function racket(ctx, metal) {
  ctx.save()
  ctx.rotate(0.67)
  ctx.translate(0, -49)
  ctx.lineCap = 'round'
  ctx.strokeStyle = ctx.fillStyle = metal
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.moveTo(0, 71)
  ctx.lineTo(0, 177)
  ctx.stroke()
  ctx.fill(new Path2D('M-16 70H16L5 92H-5Z M-9 123H9L14 183Q0 189-14 183Z'))
  ctx.lineWidth = 16
  ctx.beginPath()
  ctx.ellipse(0, 0, 60, 75, 0, 0, circle)
  ctx.stroke()
  ctx.clip()
  ctx.lineWidth = 4
  ctx.beginPath()
  for (let i = -70; i <= 70; i += 14) {
    ctx.moveTo(i, -80)
    ctx.lineTo(i, 80)
    ctx.moveTo(-65, i)
    ctx.lineTo(65, i)
  }
  ctx.stroke()
  ctx.restore()
}

function stamp(ctx, face, metal, ink) {
  ctx.fillStyle = metal
  ctx.font = '850 31px Outfit, sans-serif'
  ctx.textAlign = 'center'
  const name = 'BADMINTONCARD'
  const widths = [...name].map((letter) => ctx.measureText(letter).width + 4)
  const arc = widths.reduce((a, b) => a + b) / 412
  ctx.save()
  ctx.rotate(-arc)
  for (const [i, letter] of [...name].entries()) {
    const half = widths[i] / 412
    ctx.rotate(half)
    ctx.fillText(letter, 0, -195)
    ctx.rotate(half)
  }
  ctx.restore()
  // The two arcs follow the wordmark down to a small feather-shaped mint mark.
  ctx.strokeStyle = metal
  ctx.lineWidth = 4
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.scale(side, 1)
    ctx.beginPath()
    ctx.arc(0, 0, 205, -0.57, 1.30)
    ctx.stroke()
    ctx.restore()
  }
  ctx.fill(new Path2D('M0 191L11 205L0 219L-11 205Z M18 195L37 192L24 211H14Z M-18 195L-37 192L-24 211H-14Z'))
  if (face) racket(ctx, metal)
  else shuttle(ctx, metal, ink)
}

// Stamp the two enamel faces once. During the flip only the angle of the
// reflection, the milled wall and the projected circular planes need updating.
export function mint(face) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 768
  const ctx = canvas.getContext('2d')
  ctx.translate(384, 384)
  ctx.scale(1.6, 1.6)
  const [light, main, deep, low, ink] = materials[face]
  const chrome = ramp(ctx.createLinearGradient(-115, -195, 91, 220),
    ['#ffffff', '#b6b5d8', '#777690', '#efeafc', '#9795ac', '#ffffff'])
  const enamel = ramp(ctx.createLinearGradient(-55, -196, 86, 220), [main, deep, low])
  disc(ctx, 240, '#292338')
  disc(ctx, 238, chrome)
  disc(ctx, 227, ink)
  disc(ctx, 224, enamel)
  disc(ctx, 186, ink)
  disc(ctx, 183, chrome)
  disc(ctx, 179, low)
  disc(ctx, 173, ramp(ctx.createRadialGradient(-60, -125, 0, 12, 4, 202),
    [light, main, deep, low]))
  ctx.save()
  ctx.beginPath()
  ctx.arc(0, 0, 173, 0, circle)
  ctx.clip()
  ctx.rotate(-0.49)
  ctx.strokeStyle = '#ffffff22'
  ctx.lineWidth = 3
  ctx.stroke(new Path2D('M-140-174V174 M-123-170V174 M123-175V174 M140-174V174 M-180-104H180 M-180 104H180 M0-170V-104 M0 104V175'))
  ctx.restore()
  const silver = ramp(ctx.createLinearGradient(-24, -127, 43, 107),
    ['#fff', '#e3e3fa', '#fff', '#b1b2d8', '#faf7ff'])
  for (const [depth, metal] of [[7, ink], [4, '#88839f'], [0, silver]]) {
    ctx.save()
    ctx.translate(0, depth)
    stamp(ctx, face, metal, ink)
    ctx.restore()
  }
  return canvas
}

// A projected cylinder has two elliptical caps joined by common tangents.
// Draw the visible half of the reeded edge in its own tangent frame.
function rim(ctx, nx, ny, nz, half, phase) {
  ctx.save()
  ctx.rotate(Math.atan2(ny, nx) - pi / 2)
  const r = radius
  const minor = r * nz
  ctx.beginPath()
  ctx.ellipse(0, half, r, minor, 0, 0, pi)
  ctx.ellipse(0, -half, r, minor, 0, pi, 0, true)
  ctx.closePath()
  ctx.fillStyle = ramp(ctx.createLinearGradient(-r, 0, r, 0),
    ['#3b3151', '#a8a4c7', '#fafbff', '#8683a5', '#4b4561', '#b2acc9', '#534868'])
  ctx.fill()
  ctx.clip()
  for (let i = 0; i < 104; i++) {
    const angle = (i / 104) * circle + phase
    const facing = Math.cos(angle)
    if (facing < 0.05) continue
    const x = r * Math.sin(angle)
    const y = minor * facing
    ctx.fillStyle = '#17172d8c'
    ctx.fillRect(x, y - half * 0.83, 5 * facing, half * 1.66)
    ctx.fillStyle = '#ffffffaf'
    ctx.fillRect(x + 5 * facing, y - half * 0.83, 2 * facing, half * 1.66)
  }
  ctx.restore()
}

export function paintToken(canvas, faces, pose) {
  const ctx = canvas.getContext('2d')
  const m = pose.rotation.elements
  const sign = m[10] < 0 ? -1 : 1
  const nx = m[8] * sign, ny = m[9] * sign, nz = Math.abs(m[10])
  const h = radius * thickness / diameter
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.save()
  ctx.translate(canvas.width / 2, canvas.height / 2)
  ctx.scale(canvas.width / 504, canvas.height / 504)
  if (nz < 0.999)
    rim(ctx, -nx, -ny, nz, h * Math.hypot(nx, ny), Math.atan2(m[2], m[6]))
  ctx.transform(m[0], m[1], sign * m[4], sign * m[5], nx * h, ny * h)
  ctx.drawImage(faces[sign === 1 ? 0 : 1], -240, -240, 480, 480)
  ctx.beginPath()
  ctx.arc(0, 0, 238, 0, circle)
  ctx.clip()
  const offset = (nx + ny * 0.65) * 295
  const gloss = ctx.createLinearGradient(-280 + offset, -143, 280 + offset, 143)
  gloss.addColorStop(0, '#fff0')
  gloss.addColorStop(0.36, '#ffffff08')
  gloss.addColorStop(0.49, '#ffffff4a')
  gloss.addColorStop(0.5, '#ffffff0d')
  gloss.addColorStop(0.73, '#fff0')
  gloss.addColorStop(1, '#1b0c391c')
  ctx.fillStyle = gloss
  ctx.fillRect(-240, -240, 480, 480)
  ctx.restore()
}
