import { position } from '../src/game/layout'
import { other } from '../src/game/engine'
import { createShuttle } from './shuttle'

const $ = (id) => document.getElementById(id)
function point(zone, side) {
  const p = position(zone, side)
  return [260 + p.x * 1080, 150 + p.y * 454]
}
export function place(el, x, y, angle = 0) {
  el.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + (angle * 180) / Math.PI + ')')
}
export function guide(from, to, ratio, color, preview, trace, arrow) {
  const [x, y] = from,
    dx = to[0] - x,
    dy = to[1] - y
  const path = trace ?? 'M' + x + ' ' + y + 'l' + dx * ratio + ' ' + dy * ratio
  $('under').setAttribute('d', path)
  $('flight').setAttribute('d', path)
  $('flight').setAttribute('stroke', color)
  $('under').setAttribute('stroke', preview ? '#fff5d5' : '#234941')
  $('under').setAttribute('stroke-opacity', preview ? '.94' : '.5')
  $('guide').style.display = ''
  $('guide').style.opacity = ratio < 1 ? '.7' : '1'
  $('direction').style.display = ratio === 1 ? '' : 'none'
  $('direction').setAttribute('stroke', color)
  const k = from[0] < 800 ? 0.68 : 0.65
  if (arrow) place($('direction'), arrow.x, arrow.y, arrow.angle)
  else place($('direction'), x + dx * k, y + dy * k, Math.atan2(dy, dx))
  $('target').style.display = preview ? '' : 'none'
  place($('target'), ...to)
  $('spot').setAttribute('fill', color)
}
export function targets(side) {
  $('jokerTargets').setAttribute('display', 'inline')
  const dots = $('jokerTargets').children
  ;['midLeft', 'midRight'].forEach((z, i) => place(dots[i], ...point(z, side)))
}
export function createCourt(shuttleUrl) {
  const model = $('model'),
    fallback = $('shuttle'),
    shadow = $('shadow')
  let vector
  const repaint = () => {
    if (vector) put(...vector)
  }
  const put = createShuttle(model, fallback, $('surface'), repaint, shuttleUrl)
  function show(face, receiver, t = 1, preview) {
    const visible = Boolean(face.from)
    model.style.visibility =
      fallback.style.visibility =
      shadow.style.visibility =
        visible ? 'visible' : 'hidden'
    $('jokerTargets').setAttribute('display', 'none')
    $('guide').style.display = 'none'
    if (visible) {
      const start = point(face.from, other(receiver)),
        end = point(face.to, receiver)
      const dx = end[0] - start[0],
        dy = end[1] - start[1],
        angle = Math.atan2(dy, dx)
      const u = 1 - (1 - t) ** (face.move === 'smash' ? 1.8 : 1.43)
      const x = start[0] + dx * u,
        y = start[1] + dy * u
      const loft = ['clear', 'lob', 'long_serv', 'defense', 'lift'].includes(face.move)
        ? 1
        : face.move === 'smash'
          ? 0.38
          : 0.62
      const altitude = Math.sin(u * Math.PI) * loft
      vector = [x, y, angle, altitude, u * 4 * Math.PI, 0.18 + u * 0.14]
      paintShadow(x, y, angle, altitude)
      repaint()
      guide(start, end, u, '#fff7dd', false)
    } else {
      vector = null
      if (face.move === 'joker') targets(receiver)
    }
    if (preview?.from) {
      const from = point(preview.from, receiver),
        to = point(preview.to, other(receiver))
      guide(from, to, 1, preview.from.endsWith('Left') ? '#1949ce' : '#c73335', true)
    } else if (preview?.move === 'joker') {
      $('guide').style.display = 'none'
      targets(other(receiver))
    }
  }
  function paintShadow(x, y, angle, height) {
    place(shadow, x + 6 + height * 7, y + 12 + height * 32, angle)
    shadow.setAttribute('rx', 22 - 8 * height)
    shadow.setAttribute('opacity', 0.34 - 0.18 * height)
  }
  return { show, repaint }
}
