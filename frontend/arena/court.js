import { createShuttle } from '../gymnase/shuttle'
import { guide, place, targets } from '../gymnase/flight'
import { pose, route, shot } from './strokes'

const $ = (id) => document.getElementById(id)
function trace(stroke, frame, preview) {
  const color = preview ? (preview.from.endsWith('Left') ? '#1949ce' : '#c73335') : '#fff7dd'
  const arrow = stroke.curve ? route(stroke, 0.67) : null
  guide(stroke.start, stroke.end, frame.u, color, Boolean(preview), frame.path, arrow)
}

export function createCourt() {
  const model = $('model'),
    fallback = $('shuttle'),
    shadow = $('shadow')
  const surface = $('surface')
  // Only the playing surface takes the impact. The controls and hands stay still.
  const court = $('courtBounds').parentElement
  const lines = court.nextElementSibling
  const mat = document.createElementNS(surface.namespaceURI, 'g')
  surface.insertBefore(mat, court)
  mat.append(court, lines, $('net'))
  shadow.insertAdjacentHTML(
    'beforebegin',
    `
    <g id="slipstream" style="display:none" fill="#e1fff6" pointer-events="none">
      <path d="M-23 -9L-133 -5L-28 -2Z"/><path d="M-24 4L-98 9L-23 10Z"/>
    </g>
    <g id="lineCall" pointer-events="none" style="display:none">
      <rect x="-148" y="-75" width="296" height="156" rx="15" fill="#031e25" opacity=".35"/>
      <rect x="-148" y="-78" width="296" height="154" rx="15" fill="#11222d" stroke="#f8eee3" stroke-width="2.5"/>
      <path d="M-50 -76H-132Q-146 -76 -146 -62V60Q-146 74 -132 74H-50Z" fill="#128b76"/>
      <path d="M-50 -77V75" stroke="#f8eee3" stroke-width="10"/>
      <ellipse cx="-18" cy="0" rx="19" ry="22" transform="rotate(-18 -18 0)" fill="#ff6656" stroke="#ffb5a3" stroke-width="3"/>
      <g text-anchor="middle" fill="#fff" font-family="Barlow" font-style="italic" font-weight="900">
        <text x="74" y="-23" font-size="24" letter-spacing=".8">CHALLENGE</text>
        <text x="71" y="46" font-size="83" fill="#ff8976">OUT</text>
      </g>
    </g>`,
  )
  const air = $('slipstream'),
    call = $('lineCall')
  shadow.setAttribute('fill', '#051b25')
  let vector
  const repaint = () => {
    if (vector) put(...vector)
  }
  const put = createShuttle(model, fallback, surface, repaint)

  function paint(stroke, t) {
    const out = stroke.kind === 'calledOut'
    const flight = out ? stroke.challenged : stroke
    const visible = Boolean(flight.start)
    model.style.visibility =
      fallback.style.visibility =
      shadow.style.visibility =
        visible ? 'visible' : 'hidden'
    $('jokerTargets').setAttribute('display', 'none')
    call.style.display = out ? '' : 'none'
    air.style.display = 'none'
    mat.removeAttribute('transform')
    if (!visible) {
      vector = null
      $('guide').style.display = 'none'
      if (flight.kind === 'joker') targets(flight.receiver)
      return
    }

    const frame = pose(flight, out ? 1 : t)
    const { x, y, angle, altitude, shake, u } = frame
    const sign = Math.sign(flight.end[0] - flight.start[0])
    if (shake) place(mat, sign * shake, shake * 0.55)
    // The light is high and left. The gap, size and softness of the shadow
    // are the height reference while the overhead camera stays locked.
    place(shadow, x + 5 + altitude * 22, y + 10 + altitude * 52, angle)
    shadow.setAttribute('rx', 25 - 4 * altitude)
    shadow.setAttribute('ry', 10 - 1.5 * altitude)
    shadow.setAttribute('opacity', 0.42 - 0.105 * altitude)
    shadow.style.filter = 'blur(' + (1.15 + altitude * 2.55) + 'px)'
    vector = [x, y, angle, altitude * 1.36, frame.roll, frame.pitch]
    repaint()
    trace(flight, frame, false)

    if (flight.time <= 525 && u > 0 && u < 1) {
      const wake = Math.min(1, u * 4, (1 - u) * 5)
      const length = Math.min(1, Math.hypot(x - flight.start[0], y - flight.start[1]) / 140)
      place(air, x, y, angle)
      air.setAttribute(
        'transform',
        air.getAttribute('transform') + ' scale(' + length * (flight.impact ? 1 : 0.65) + ' 1)',
      )
      air.style.opacity = wake * (flight.impact ? 0.67 : 0.32)
      air.style.display = ''
    }
    if (out) {
      // A symbolic line call on the empty half. The disputed stroke stays
      // frozen at its actual endpoint, with no fabricated out-of-bounds shot.
      const k = Math.min(1, t / 0.39)
      call.setAttribute(
        'transform',
        `translate(${x < 800 ? 1118 : 482} ${flight.start[1] > 377 ? 272 : 483}) scale(${1 - 0.16 * (1 - k) ** 3})`,
      )
      call.style.opacity = Math.min(1, k * 2)
    }
  }
  function show(face, receiver, t = 1, preview) {
    paint(shot(face, receiver), t)
    if (preview?.from) {
      const path = shot(preview, 1 - receiver)
      trace(path, pose(path, 1), preview)
    } else if (preview?.move === 'joker') {
      $('guide').style.display = 'none'
      targets(1 - receiver)
    }
  }
  return { show, paint, repaint }
}
