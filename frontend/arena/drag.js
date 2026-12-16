// Use the same SVG coordinates as the hand and the placement animation.
// Pointer capture keeps a swipe on its original card, even over the deck.
export function bindDrag({ hand, court, ready, preview, drop, cardSprite, reduced }) {
  const board = hand.ownerSVGElement
  const layer = document.getElementById('cardMotion')
  let press = null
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
    const position = new DOMPoint(x, y).matrixTransform(press.inverse)
    const { left, right, top, bottom } = press.bounds
    const over = x >= left && x <= right && y >= top && y <= bottom
    const flat = reduced()
    press.pose = {
      x: position.x + press.dx,
      y: position.y + press.dy,
      scale: press.scale,
      angle: over ? -3 : 0,
      pitch: flat ? 0 : -9,
      yaw: flat ? 0 : 13 * Math.tanh((x - press.x) / 95),
    }
    press.paint(press.pose, flat ? 0 : 1)
    if (press.over !== over) {
      press.over = over
      board.classList.toggle('overCourt', over)
      preview(press.id, over)
    }
  }

  function cancel() {
    if (!press) return
    const { node, pointer, paint } = press
    press = null
    if (node.hasPointerCapture(pointer)) node.releasePointerCapture(pointer)
    if (!paint) return
    layer.replaceChildren()
    node.classList.remove('carried')
    board.classList.remove('dragging', 'overCourt')
    preview(null)
  }

  // A click can still follow pointerup on the captured element, even after
  // an aborted drop. A fresh press or a keyboard click must stay usable.
  window.addEventListener(
    'pointerdown',
    () => {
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
    if (!node || !event.isPrimary || event.button !== 0 || press || !ready()) return
    const inverse = board.getScreenCTM().inverse()
    const { clientX: x, clientY: y, pointerId: pointer } = event
    const start = new DOMPoint(x, y).matrixTransform(inverse)
    const matrix = inverse.multiply(node.querySelector('.lift').getScreenCTM())
    const scale = Math.hypot(matrix.a, matrix.b)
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
      dx: (matrix.e - start.x) * 0.75,
      dy: (matrix.f - start.y) * 0.75 - (event.pointerType === 'touch' ? 100 : 12) * scale,
      scale: Math.min(0.52, scale * 1.06),
    }
    node.setPointerCapture(pointer)
  })
  hand.addEventListener('pointermove', move)
  hand.addEventListener('pointerup', (event) => {
    if (press?.pointer !== event.pointerId) return
    // A resize event can arrive one frame after the viewport changes.
    if (innerWidth !== press.width || innerHeight !== press.height) return cancel()
    move(event)
    const { id, pose, over } = press
    cancel()
    if (over && ready()) drop(id, { id, pose })
  })
  const interrupt = (event) => {
    if (event.pointerId === press?.pointer) cancel()
  }
  hand.addEventListener('pointercancel', interrupt)
  hand.addEventListener('lostpointercapture', interrupt)
  window.addEventListener('blur', cancel)
  document.addEventListener('visibilitychange', cancel)
  return { cancel, active: () => Boolean(press?.paint) }
}
