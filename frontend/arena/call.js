import { canChallenge, isRuling } from '../src/game/engine'
import { ease, inSentence } from './interval'
import { impact } from './service-scene.js'

// A player left without a return spends the Let of the set. Once it is used,
// the same situation is a return fault and the point goes to the opponent.
// Faults on serve, video rulings and winning strokes have their own endings.
export function blockedCall(game, names) {
  const { phase, top, turn, server } = game
  if (phase === 'let')
    return {
      kind: 'let',
      side: turn,
      who: names[turn],
      reason: 'Gêne extérieure',
      title: 'Let',
      effect: 'Point à rejouer',
    }
  if (!['point', 'set', 'over'].includes(phase)) return null
  if (canChallenge(top) || isRuling(top.move) || top.move === 'serveOut') return null
  return {
    kind: 'fault',
    side: 1 - server,
    who: names[1 - server],
    reason: 'Mauvais retour',
    title: 'Faute',
    effect: 'Point pour ' + inSentence(names[server]),
  }
}

// The movement keeps its own pace. The announcement then holds still, so that
// the player has time to read who is blocked and what happens to the point.
const motion = { let: 1900, fault: 2500 }
export const reading = { let: 3600, fault: 4400 }
// Share of the movement at which the shuttle meets the net.
const contact = 0.2

// Side view of the failed return, seen from the player's own half. The cork
// follows an arc, tightens the net, then drops back on the title below it.
export function failedReturn(t) {
  const approach = Math.min(1, t / contact)
  const push = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - contact) / 0.1)))
  const fall = Math.min(1, Math.max(0, (t - contact - 0.05) / 0.21))
  const x = -330 + 311 * approach + 9 * push - 46 * ease(fall, 0, 1)
  const y = -92 - 210 * approach * (1 - approach) + 57 * fall * fall
  const climb = Math.atan2(-210 * (1 - 2 * approach), 311) * (180 / Math.PI)
  return { x, y, angle: climb + (104 - climb) * ease(fall, 0, 0.8), push, approach }
}

export function callBanner(stage, call, cue, reduced, onFinish) {
  const layer = document.createElement('div')
  layer.id = 'rallyCall'
  layer.dataset.kind = call.kind
  layer.dataset.side = call.side
  layer.setAttribute('role', 'status')
  layer.setAttribute('aria-label', call.title + '. ' + call.effect + '. ' + call.who + ' · ' + call.reason)
  layer.innerHTML = `<div class="callBoard" aria-hidden="true">
    <div class="callWho"><b></b><span></span></div>
    ${
      call.kind === 'let'
        ? '<svg class="callLoop" viewBox="-60 -60 120 120"><path d="M-33 -33A47 47 0 1 1 -47 9" pathLength="1"/><path d="M-37 -57V-30H-10"/></svg>'
        : `<svg class="callNet" viewBox="-350 -170 700 170">
            <path class="callTail"/>
            <path class="callMesh"/><path class="callTape"/>
            <g class="callBird"><g class="whiteBird" transform="rotate(90)"><use href="#birdPrint"/></g></g>
          </svg>`
    }
    <strong></strong>
    <div class="callEffect"></div>
  </div>`
  const find = (name) => layer.querySelector(name)
  const [who, title, effect] = ['.callWho', 'strong', '.callEffect'].map(find)
  const [loop, tail, mesh, tape, bird] = ['.callLoop', '.callTail', '.callMesh', '.callTape', '.callBird'].map(find)
  who.firstElementChild.textContent = call.who
  who.lastElementChild.textContent = call.reason
  title.textContent = call.title
  effect.textContent = call.effect
  // The court is mirrored for the player on the right.
  if (call.side && !loop) find('.callNet').style.transform = 'scaleX(-1)'
  stage.inert = true
  stage.after(layer)
  let sounded = false
  let silence

  function signal() {
    sounded = true
    if (call.kind === 'let') return cue('click')
    // The net and its short falling signal come from the service fault replay.
    // Without that recording, the usual score sound still marks the point.
    silence = cue('serviceFault', impact - 0.02)
    if (!silence) cue(call.lost ? 'lose' : 'win')
  }
  function render(progress) {
    const ms = progress * reading[call.kind]
    const t = ms / motion[call.kind]
    const start = loop ? 0 : contact
    const enter = ease(t, 0, 0.08)
    const land = ease(t, start, start + 0.11)
    const explain = ease(t, start + 0.17, start + 0.3)
    layer.style.opacity = enter * (1 - ease(ms, reading[call.kind] - 230, reading[call.kind]))
    who.style.transform = `translateY(${-50 * (1 - enter)}%)`
    title.style.opacity = land
    title.style.transform = `skewX(-11deg) scale(${1.35 - 0.35 * land})`
    effect.style.opacity = explain
    effect.style.transform = `translateY(${45 * (1 - explain)}%)`
    if (loop) {
      const turn = ease(t, 0.03, 0.4)
      loop.style.transform = `rotate(${-360 * (1 - turn)}deg)`
      loop.firstElementChild.style.strokeDashoffset = 1 - turn
    } else {
      const { x, y, angle, push, approach } = failedReturn(t)
      bird.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`)
      mesh.setAttribute('d', `M0 -150Q${36 * push} -84 0 0`)
      tape.setAttribute('d', `M0 -154Q${7 * push} -147 ${7 * push} -139`)
      const back = failedReturn(contact * Math.max(0, approach - 0.62))
      const middle = failedReturn(contact * Math.max(0, approach - 0.31))
      const cx = 2 * middle.x - (back.x + x) / 2
      const cy = 2 * middle.y - (back.y + y) / 2
      tail.setAttribute('d', `M${back.x} ${back.y}Q${cx} ${cy - 11} ${x} ${y - 13}V${y + 13}Q${cx} ${cy + 11} ${back.x} ${back.y}Z`)
      tail.style.opacity = 0.8 * (1 - ease(t, contact, contact + 0.05))
    }
    if (!sounded && t >= start) signal()
  }
  function finish(cancel = false) {
    silence?.()
    layer.remove()
    stage.inert = false
    if (!cancel) onFinish()
  }
  render(reduced ? 0.8 : 0)
  return { ms: reading[call.kind], render: reduced ? undefined : render, finish }
}
