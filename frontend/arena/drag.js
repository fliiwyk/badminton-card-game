import { carry, returnFrame } from './grip'

function poseOf(element, inverse, offset = 0) {
  const m = inverse.multiply(element.getScreenCTM()).translate(0, offset)
  return {
    x: m.e,
    y: m.f,
    scale: Math.hypot(m.a, m.b),
    angle: (Math.atan2(m.b, m.a) * 180) / Math.PI,
  }
}

// The captured pointer, the card held for confirmation and the return
// animation share a single sheet. A new action may interrupt the return.
export function bindDrag({ hand, court, ready, preview, drop, cardSprite, reduced }) {
  const board = hand.ownerSVGElement
  const layer = document.getElementById('cardMotion')
  let press = null
  let held = null
  let returning = 0
  let suppressClick = false

  function move(event) {
    if (event.pointerId !== press?.pointer) return
    const { clientX: x, clientY: y } = event
    if (!press.paint) {
      if (Math.hypot(x - press.x, y - press.y) < 8) return
      suppressClick = true
      press.paint = cardSprite(press.id)
      press.node.classList.add('carried')
      board.classList.add('dragging')
    }
    const p = new DOMPoint(x, y).matrixTransform(press.inverse)
    const { left, right, top, bottom } = press.bounds
    const over = x >= left && x <= right && y >= top && y <= bottom
    const { start, origin, touch } = press
    const frame = carry(start, p.x - origin.x, p.y - origin.y, touch, reduced())
    press.frame = frame
    press.paint(frame.pose, frame.lift)
    if (press.over !== over) {
      press.over = over
      board.classList.toggle('overCourt', over)
      preview(press.id, over)
    }
  }

  function release() {
    if (!press) return
    const { node, pointer, paint } = press
    if (paint) held = press
    press = null
    if (node.hasPointerCapture(pointer)) node.releasePointerCapture(pointer)
    if (!paint) return
    board.classList.remove('dragging', 'overCourt')
    preview(null)
  }

  function cancel() {
    release()
    if (!held) return
    cancelAnimationFrame(returning)
    returning = 0
    layer.replaceChildren()
    held.node.classList.remove('carried')
    held = null
  }

  function take(id) {
    const card = held && !returning ? { id: held.id, ...held.frame, dragged: true } : null
    cancel()
    if (card || !id || reduced()) return card
    // A click can happen halfway through the CSS lift. Begin on the actual
    // printed face, including its current rotation and magnification.
    const face = hand.querySelector(`[data-id="${id}"] .lift`)
    return face && { id, pose: poseOf(face, board.getScreenCTM().inverse()), dragged: false }
  }

  function restore() {
    if (!held || returning) return
    if (reduced()) return cancel()
    const { paint, frame, home } = held
    const start = performance.now()
    const distance = Math.hypot(frame.pose.x - home.x, frame.pose.y - home.y)
    const duration = 155 + Math.min(120, distance * 0.18)
    function tick(now) {
      const t = (now - start) / duration
      if (t >= 1) return cancel()
      const current = returnFrame(frame.pose, home, frame.lift, t)
      paint(current.pose, current.lift)
      returning = requestAnimationFrame(tick)
    }
    returning = requestAnimationFrame(tick)
  }

  // A click can still follow pointerup on the captured element, even after
  // an aborted drop. A fresh press or a keyboard click must stay usable.
  window.addEventListener(
    'pointerdown',
    () => {
      if (returning) cancel()
      suppressClick = false
    },
    true,
  )
  window.addEventListener(
    'click',
    (event) => {
      if (suppressClick && event.detail) {
        event.preventDefault()
        event.stopPropagation()
        suppressClick = false
      }
    },
    true,
  )
  hand.addEventListener('pointerdown', (event) => {
    const node = event.target.closest('.handCard.playable')
    if (!node || !event.isPrimary || event.button !== 0 || press || held || !ready()) return
    const inverse = board.getScreenCTM().inverse()
    const { clientX: x, clientY: y, pointerId: pointer } = event
    press = {
      node,
      pointer,
      x,
      y,
      inverse,
      id: Number(node.dataset.id),
      width: innerWidth,
      height: innerHeight,
      bounds: court.getBoundingClientRect(),
      origin: new DOMPoint(x, y).matrixTransform(inverse),
      start: poseOf(node.querySelector('.lift'), inverse),
      home: poseOf(node, inverse, -21),
      touch: event.pointerType === 'touch',
    }
    node.setPointerCapture(pointer)
  })
  hand.addEventListener('pointermove', move)
  hand.addEventListener('pointerup', (event) => {
    if (press?.pointer !== event.pointerId) return
    // A resize event can arrive one frame after the viewport changes.
    if (innerWidth !== press.width || innerHeight !== press.height) return cancel()
    move(event)
    release()
    if (!held) return
    if (held.over && ready()) drop(held.id)
    else restore()
  })
  const interrupt = (event) => {
    if (event.pointerId === press?.pointer) cancel()
  }
  hand.addEventListener('pointercancel', interrupt)
  hand.addEventListener('lostpointercapture', interrupt)
  window.addEventListener('keydown', () => {
    if (returning) cancel()
  })
  window.addEventListener('blur', cancel)
  document.addEventListener('visibilitychange', cancel)
  return { cancel, take, restore, active: () => Boolean(press?.paint) }
}
