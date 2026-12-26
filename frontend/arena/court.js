import shuttleUrl from './media/shuttle-nacre.glb?url'
import { createShuttle } from '../gymnase/shuttle'
import { guide, place, targets } from '../gymnase/flight'
import { pose, route, shot } from './strokes'
import { createFlame } from './flame'
import { createGoldTrail } from './gold-trail'
import { createSwirl } from './swirl'

const $ = (id) => document.getElementById(id)
function trace(stroke, frame, preview) {
  const ink = stroke.golden ? '#ffcf46' : '#fff7dd'
  const color = preview ? (preview.from.endsWith('Left') ? '#1949ce' : '#c73335') : ink
  const arrow = stroke.curve ? route(stroke, 0.67) : null
  guide(stroke.start, stroke.end, frame.u, color, Boolean(preview), frame.path, arrow)
  // The base of the path carries the colour of the player who hits the shuttle.
  // A preview keeps the printed red or blue dashes, with only the round base.
  // Only the dashes fade during the flight, so the colour stays clear.
  $('guide').style.opacity = '1'
  $('under').style.opacity = $('flight').style.opacity = frame.u < 1 ? '.7' : '1'
  const tint = 'var(--player' + stroke.player + ')'
  place($('origin'), ...stroke.start)
  $('origin').style.fill = tint
  $('departure').style.display = preview ? 'none' : ''
  $('departure').style.stroke = tint
  $('departure').setAttribute('d', route(stroke, Math.min(frame.u, 0.3)).path)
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
    </g>`,
  )
  $('guide').insertAdjacentHTML(
    'beforeend',
    `<path id="departure" fill="none" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="11 17"/>
    <g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`,
  )
  const air = $('slipstream')
  const goldTrail = createGoldTrail(air)
  const swirl = createSwirl(air)
  const flame = createFlame(shadow)
  // Keep the animated strokes on a separate surface. Repainting the guide
  // must not repaint the parquet, the net and every printed card on WebKit.
  const overlay = document.createElementNS(surface.namespaceURI, 'svg')
  const motion = document.createElementNS(surface.namespaceURI, 'g')
  overlay.id = 'flightLayer'
  overlay.setAttribute('aria-hidden', 'true')
  overlay.append(motion)
  model.before(overlay)
  motion.append($('guide'), $('jokerTargets'), $('goldTrail'), $('spinSwirl'), air, $('smashFire'), shadow, fallback)
  fallback.firstElementChild.setAttribute('href', '#nacre')
  fallback.classList.remove('whiteBird')
  // A fixed soft edge avoids rebuilding an SVG blur on every animation frame.
  overlay.insertAdjacentHTML('afterbegin', `<defs>
    <radialGradient id="contactShadow">
      <stop stop-color="#02131f"/>
      <stop offset=".54" stop-color="#02131f" stop-opacity=".85"/>
      <stop offset="1" stop-color="#02131f" stop-opacity="0"/>
    </radialGradient>
  </defs>`)
  shadow.setAttribute('fill', 'url(#contactShadow)')
  let vector, projection, displayedFace, displayedReceiver
  const repaint = () => {
    if (vector) put(...vector, projection)
  }
  const put = createShuttle(model, fallback, surface, repaint, shuttleUrl)

  function paint(stroke, t) {
    displayedFace = null
    const out = stroke.kind === 'calledOut'
    const flight = out ? stroke.challenged : (stroke.failedService ?? stroke)
    const visible = Boolean(flight.start)
    model.style.visibility =
      fallback.style.visibility =
      shadow.style.visibility =
        visible ? 'visible' : 'hidden'
    $('jokerTargets').setAttribute('display', 'none')
    air.style.display = 'none'
    mat.removeAttribute('transform')
    if (!visible) {
      goldTrail(flight)
      swirl(flight)
      flame(flight)
      vector = null
      $('guide').style.display = 'none'
      if (flight.kind === 'joker') targets(flight.receiver)
      return
    }

    const frame = pose(flight, out ? 1 : t)
    const { x, y, altitude, shake, u } = frame
    const angle = frame.angle + frame.tumble
    const sign = Math.sign(flight.end[0] - flight.start[0])
    if (shake) place(mat, sign * shake, shake * 0.55)
    // The light is high and left. The gap, size and softness of the shadow
    // are the height reference while the overhead camera stays locked.
    place(shadow, x + 5 + altitude * 27, y + 10 + altitude * 62, angle)
    shadow.setAttribute('rx', 34 - 4 * altitude)
    shadow.setAttribute('ry', 14 + 4 * altitude)
    shadow.setAttribute('opacity', 0.55 - 0.28 * altitude)
    vector = [x, y, angle, 0.22 + altitude * 1.32, frame.roll, frame.pitch]
    repaint()
    trace(flight, frame, false)

    goldTrail(flight, frame)
    swirl(flight, frame)
    flame(flight, frame)
    if (!flight.golden && !flight.fire && flight.height <= 0.14 && u > 0 && u < 1) {
      const wake = Math.min(1, u * 4, (1 - u) * 5)
      const length = Math.min(1, Math.hypot(x - flight.start[0], y - flight.start[1]) / 140)
      place(air, x, y, angle)
      air.setAttribute('transform', air.getAttribute('transform') + ' scale(' + length * 0.65 + ' 1)')
      air.style.opacity = wake * 0.32
      air.style.display = ''
    }
  }
  function show(face, receiver, t = 1, preview) {
    // Crossing the hand changes the guide, not the resting shuttle.
    const same = t === 1 && displayedFace === face && displayedReceiver === receiver
    if (!same) {
      paint(shot(face, receiver), t)
      if (t === 1) {
        displayedFace = face
        displayedReceiver = receiver
      }
    } else {
      $('jokerTargets').setAttribute('display', 'none')
      if (!preview?.from && preview?.move !== 'joker') {
        const resting = shot(face, receiver)
        if (resting.start) trace(resting, pose(resting, 1), false)
        else {
          $('guide').style.display = 'none'
          if (resting.kind === 'joker') targets(receiver)
        }
      }
    }
    if (preview?.from) {
      const path = shot(preview, 1 - receiver)
      trace(path, pose(path, 1), preview)
    } else if (preview?.move === 'joker') {
      $('guide').style.display = 'none'
      targets(1 - receiver)
    }
  }
  function resize() {
    // The camera is orthographic. Only a layout change moves the surface.
    overlay.setAttribute('viewBox', surface.ownerSVGElement.getAttribute('viewBox'))
    motion.setAttribute('transform', surface.getAttribute('transform'))
    projection = surface.getScreenCTM()
    repaint()
  }
  return { show, paint, resize }
}
