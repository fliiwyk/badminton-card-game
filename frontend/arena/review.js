import { MathUtils, TextureLoader, WebGLRenderer } from 'three'
import * as line from './review-scene'
import * as net from './service-scene'
import gym from './media/gymnase.webp'
import './review.css'

const { smoothstep: ease } = MathUtils

// Keep one small, idle WebGL context between calls. No extra animation loop:
// the shot shares the court clock, including pause, resize and reduced motion.
let studio
function createStudio() {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context })
  const hall = new TextureLoader().load(gym)
  canvas.addEventListener('webglcontextlost', () => {
    studio = null
  })
  renderer.setSize(16, 16, false)
  return { renderer, hall, plans: new Map() }
}

export function prepareReview(move) {
  if (studio === undefined) studio = createStudio()
  if (!studio) return null
  const { renderer, hall, plans } = studio
  const take = move === 'serveOut' ? net : line
  if (!plans.has(take)) {
    const plan = take.build(hall)
    renderer.render(plan.scene, plan.camera)
    plans.set(take, { renderer, ...plan })
  }
  return plans.get(take)
}

// A Challenge has a ruling, IN or OUT, with the player who wins the point.
// Its answer holds longer than the replay, as nobody knew it before.
const reading = 1.3
export function startReview(stage, name, kind, cue, skip, move, ruling) {
  const shot = prepareReview(move)
  if (!shot) return null
  const service = move === 'serveOut'
  const { renderer, camera, scene, at, duration } = shot
  const { impact, verdict } = service ? net : line
  const total = duration + (ruling ? reading : 0)
  const screen = document.createElement('div')
  screen.id = 'review'
  screen.dataset.move = move
  screen.setAttribute('role', 'status')
  screen.setAttribute('aria-label', 'Arbitrage vidéo. Espace pour passer.')
  screen.innerHTML = `
    <div class="replayFlag">
      <b><svg viewBox="0 0 24 24"><path d="M5 9A8 8 0 1 1 5 16M5 3V9H11" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M10 8.6V16L16 12Z" fill="currentColor"/></svg>Challenge</b>
      <span></span>
    </div>
    <svg class="replayBrand" viewBox="0 0 882 338"><g fill="currentColor" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
      <use href="#bc-top"/><use href="#bc-card"/><use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
    </g></svg>
    <div class="decision" aria-hidden="true"><b>OUT</b></div>`
  if (service) {
    screen.querySelector('.replayFlag b').lastChild.textContent = 'Ralenti'
    screen.querySelector('.decision b').textContent = 'Faute de service'
  }
  if (ruling) {
    screen.dataset.call = ruling.call
    screen.querySelector('.decision b').textContent = ruling.call
    const effect = document.createElement('span')
    effect.textContent = ruling.effect
    screen.querySelector('.decision').append(effect)
  }
  screen.querySelector('.replayFlag span').textContent = name
  screen.prepend(renderer.domElement)
  screen.onclick = skip
  const lost = () => {
    silence()
    screen.hidden = true
  }
  renderer.domElement.addEventListener('webglcontextlost', lost)
  stage.inert = true
  document.body.append(screen)
  const decision = screen.querySelector('.decision')
  let width,
    height,
    nextBeat = 0,
    stopSound,
    audioStart,
    faultSignalled = false,
    hit = false,
    announced = false

  function silence() {
    stopSound?.()
    stopSound = undefined
  }

  // One continuous track follows the replay. Resume at the current frame
  // after a timeout, delayed decode or a stall in the capped match clock.
  function syncService(t) {
    if (document.hidden || t >= duration) return silence()
    const start = performance.now() / 1000 - t
    if (stopSound && Math.abs(start - audioStart) < 0.09) return
    silence()
    stopSound = cue('serviceFault', t)
    audioStart = start
  }
  if (service) document.addEventListener('visibilitychange', silence)

  function render(progress) {
    if (!studio) return
    if (width !== innerWidth || height !== innerHeight) {
      width = innerWidth
      height = innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(2304000 / (width * height)))
      renderer.setSize(Math.round(width * ratio), Math.round(height * ratio), false)
    }
    const t = progress * total
    at(Math.min(t, duration), kind, ruling?.call === 'in')
    renderer.render(scene, camera)
    const start = 110 * (1 - ease(t, 0, 0.165)),
      end = 110 * (1 - ease(t, total - 0.18, total))
    screen.style.clipPath = `polygon(${start - 10}% 100%, ${start}% 0, ${end}% 0, ${end - 10}% 100%)`
    const reveal = ease(t, verdict, verdict + line.revealTime)
    decision.style.opacity = reveal
    decision.style.transform = `translateY(${(1 - reveal) * 25}%) skewX(-11deg)`
    if (service) {
      syncService(t)
      // The descending cue is part of the track. A skip before it still
      // needs the normal score sound, a skip afterwards must not repeat it.
      if (stopSound && t >= net.release && t < net.release + 0.4) faultSignalled = true
    }
    // The match clock stops during a timeout. Never queue wall-clock beats
    // or replay missed pulses after a resize, a skip or reduced motion.
    while (!service && nextBeat < line.beats.length && t >= line.beats[nextBeat]) {
      if (!document.hidden && t - line.beats[nextBeat] < 0.11) stopSound = cue('heartbeat', nextBeat)
      nextBeat++
    }
    if (!service && !hit && t >= impact) {
      hit = true
      silence()
    }
    if (!announced && t >= verdict) {
      announced = true
      if (!service) silence()
      const answer = ruling?.call === 'in' ? 'Volant bon' : 'Volant dehors'
      screen.setAttribute(
        'aria-label',
        service ? 'Faute de service' : ruling ? answer + '. ' + ruling.effect : answer,
      )
    }
  }
  function finish() {
    silence()
    if (service) document.removeEventListener('visibilitychange', silence)
    renderer.domElement.removeEventListener('webglcontextlost', lost)
    screen.remove()
    stage.inert = false
    renderer.setSize(16, 16, false)
    return faultSignalled
  }
  render(0)
  return { ms: total * 1000, render, silence, finish }
}
