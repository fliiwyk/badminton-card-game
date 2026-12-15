import { MathUtils, TextureLoader, WebGLRenderer } from 'three'
import { beats, build, duration, revealTime, verdict } from './review-scene'
import gym from './media/gymnase.webp'
import './review.css'

const { smoothstep: ease } = MathUtils

// Keep one small, idle WebGL context between calls. No extra animation loop:
// the shot shares the court clock, including pause, resize and reduced motion.
let studio
export function prepareReview() {
  if (studio !== undefined) return studio
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false })
  if (!context) return (studio = null)
  const renderer = new WebGLRenderer({ canvas, context })
  const hall = new TextureLoader().load(gym)
  const plan = build(hall)
  canvas.addEventListener('webglcontextlost', () => {
    studio = null
  })
  renderer.setSize(16, 16, false)
  renderer.render(plan.scene, plan.camera)
  studio = { renderer, ...plan }
  return studio
}

export function startReview(stage, name, kind, cue, skip) {
  const shot = prepareReview()
  if (!shot) return null
  const { renderer, camera, scene, at } = shot
  const screen = document.createElement('div')
  screen.id = 'review'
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
  screen.querySelector('span').textContent = name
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
    stopBeat,
    announced = false

  function silence() {
    stopBeat?.()
    stopBeat = undefined
  }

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
    const t = progress * duration
    at(t, kind)
    renderer.render(scene, camera)
    const start = 110 * (1 - ease(t, 0, 0.165)),
      end = 110 * (1 - ease(t, duration - 0.18, duration))
    screen.style.clipPath = `polygon(${start - 10}% 100%, ${start}% 0, ${end}% 0, ${end - 10}% 100%)`
    const reveal = ease(t, verdict, verdict + revealTime)
    decision.style.opacity = reveal
    decision.style.transform = `translateY(${(1 - reveal) * 25}%) skewX(-11deg)`
    // The match clock stops during a timeout. Never queue wall-clock beats
    // or replay missed pulses after a resize, a skip or reduced motion.
    while (nextBeat < beats.length && t >= beats[nextBeat]) {
      if (!document.hidden && t - beats[nextBeat] < 0.11) stopBeat = cue('heartbeat', nextBeat)
      nextBeat++
    }
    if (!announced && t >= verdict) {
      announced = true
      silence()
      screen.setAttribute('aria-label', 'Volant dehors')
    }
  }
  function finish() {
    silence()
    renderer.domElement.removeEventListener('webglcontextlost', lost)
    screen.remove()
    stage.inert = false
    renderer.setSize(16, 16, false)
  }
  render(0)
  return { ms: duration * 1000, render, silence, finish }
}
