import { handPose } from './grip'
import { sheet } from './deal'
import { placement, projector } from './paper'
import './card-stage.css'

// The match owns the clock, including pause, drag, resize and reduced motion.
// Only cards in transit get a 3D surface. Hidden draws have two printed backs.
export function createCardStage() {
  const layer = document.createElement('div')
  layer.id = 'cardMotion'
  layer.setAttribute('aria-hidden', 'true')
  document.getElementById('cardMotion').replaceWith(layer)
  const copies = new Map()
  let unit, midY
  function resize({ boardWidth, baseHeight }) {
    unit = Math.min(innerWidth / boardWidth, innerHeight / baseHeight)
    midY = baseHeight / 2
  }
  function sprite(id) {
    const { paper, foil, tint } = sheet({ kind: 'moving', face: id })
    const shadow = document.createElement('div')
    shadow.className = 'cardCast'
    layer.append(shadow, paper)
    const [longEdge, shortEdge] = paper.querySelectorAll('i')
    const project = projector()
    return (pose, lift, flip = 1) => {
      const frame = project(pose, lift, flip, unit, midY)
      const side = frame.faceUp ? 1 : 0
      paper.classList.toggle('faceUp', frame.faceUp)
      paper.children[side].style.transform = frame.transform
      longEdge.style.transform = frame.longEdge
      shortEdge.style.transform = frame.shortEdge
      shadow.style.transform = frame.shadow
      shadow.style.opacity = 0.52 - 0.32 * lift
      foil[side].style.transform = `translateX(${frame.sweep}px)`
      foil[side].style.opacity = frame.reflection
      tint[side].style.opacity = frame.shade
    }
  }

  // WebKit repaints the whole filtered SVG hand on every transform. Keep the
  // vector art still on compositor layers while closing or opening the gap.
  function slide(node, pose) {
    let copy = copies.get(node)
    if (!copy) {
      copy = document.createElement('div')
      copy.className = 'slidingCard'
      const id = node.dataset.id
      copy.innerHTML = id
        ? `<svg viewBox="0 0 360 520"><use href="#face-${id}"/><rect width="360" height="514" rx="20" fill="#02142b" opacity=".46"/></svg>`
        : '<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>'
      layer.insertBefore(copy, layer.querySelector('.cardCast'))
      copies.set(node, copy)
      node.style.visibility = 'hidden'
    }
    const { x, y, angle, scale } = pose
    const cx = (x - 800) * unit
    const cy = (y - midY + (node.dataset.id ? 3 * scale : 0)) * unit
    copy.style.transform = `translate3d(${cx}px,${cy}px,0) rotate(${angle}deg) scale(${scale * unit})`
  }
  function clear() {
    for (const node of copies.keys()) node.style.removeProperty('visibility')
    copies.clear()
  }
  return { resize, slide, clear, sprite, placement, handPose }
}
