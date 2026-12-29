import shuttleUrl from './media/shuttle-nacre.glb?url'
import { createShuttle } from '../gymnase/shuttle'
import { guide, place, targets } from '../gymnase/flight'
import { isRuling } from '../src/game/engine'
import { pose, route, shot } from './strokes'
import { createComet, createTrace } from './comet'
import { createFlame } from './flame'
import { createGoldTrail } from './gold-trail'
import { createSwirl } from './swirl'

const $ = (id) => document.getElementById(id)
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
  const line = createTrace($('guide'))
  $('guide').insertAdjacentHTML(
    'beforeend',
    `<g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`,
  )
  const comet = createComet(shadow)
  const goldTrail = createGoldTrail(shadow)
  const swirl = createSwirl(shadow)
  const flame = createFlame(shadow)
  // Keep the animated strokes on a separate surface. Repainting the guide
  // must not repaint the parquet, the net and every printed card on WebKit.
  const overlay = document.createElementNS(surface.namespaceURI, 'svg')
  const motion = document.createElementNS(surface.namespaceURI, 'g')
  overlay.id = 'flightLayer'
  overlay.setAttribute('aria-hidden', 'true')
  overlay.append(motion)
  model.before(overlay)
  // The shadow stays on the ground, below everything that flies.
  motion.append($('guide'), $('jokerTargets'), shadow)
  motion.append($('comet'), $('goldTrail'), $('spinSwirl'), $('smashFire'), fallback)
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

  // A played shot leaves a fine line along its flight. A preview keeps the
  // straight red or blue dashes of the printed card. Both start from a round
  // base in the colour of the player who hits the shuttle.
  function trace(stroke, frame, preview) {
    for (const id of ['under', 'flight', 'direction', 'target']) $(id).style.display = preview ? '' : 'none'
    if (preview) {
      const color = preview.from.endsWith('Left') ? '#1949ce' : '#c73335'
      const arrow = stroke.curve ? route(stroke, 0.67) : null
      guide(stroke.start, stroke.end, frame.u, color, true, frame.path, arrow)
      line(null)
    } else line(stroke, frame.u)
    $('guide').style.display = ''
    place($('origin'), ...stroke.start)
    $('origin').style.fill = 'var(--player' + stroke.player + ')'
  }

  function paint(stroke, t) {
    displayedFace = null
    const ruled = isRuling(stroke.kind)
    const flight = ruled ? stroke.challenged : (stroke.failedService ?? stroke)
    const visible = Boolean(flight.start)
    model.style.visibility =
      fallback.style.visibility =
      shadow.style.visibility =
        visible ? 'visible' : 'hidden'
    $('jokerTargets').setAttribute('display', 'none')
    mat.removeAttribute('transform')
    if (!visible) {
      comet(flight)
      goldTrail(flight)
      swirl(flight)
      flame(flight)
      vector = null
      $('guide').style.display = 'none'
      if (flight.kind === 'joker') targets(flight.receiver)
      return
    }

    const frame = pose(flight, ruled ? 1 : t)
    const { x, y, altitude, seen, shake } = frame
    const sign = Math.sign(flight.end[0] - flight.start[0])
    if (shake) place(mat, sign * shake, shake * 0.55)
    // The shadow follows the printed path on the ground. Its gap with the lifted
    // shuttle, its size and its softness all tell the height.
    place(shadow, x + 5 + altitude * 9, y + 10 + altitude * 8, frame.angle)
    shadow.setAttribute('rx', 34 - 4 * altitude)
    shadow.setAttribute('ry', 14 + 4 * altitude)
    shadow.setAttribute('opacity', 0.55 - 0.28 * altitude)
    vector = [seen.x, seen.y, seen.angle + frame.tumble, 0.22 + altitude * 1.32, frame.roll, frame.pitch]
    repaint()
    trace(flight, frame, false)

    comet(flight, frame)
    goldTrail(flight, frame)
    swirl(flight, frame)
    flame(flight, frame)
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
