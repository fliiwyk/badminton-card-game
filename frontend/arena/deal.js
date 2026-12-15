import { MathUtils, Vector3 } from 'three'
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js'
import { build, cardWidth } from './deal-scene.js'
import { titleOpacity } from './interval'
import './deal.css'

const $ = (id) => document.getElementById(id)

// Sample the slot transforms, not the axis-aligned bounding boxes of tilted
// cards. The SVG table owns this layout, including the two-row phone variant.
function readMarks(serviceId) {
  function mark(node, kind, width, face, index) {
    const { a, b, e, f } = node.getScreenCTM()
    return {
      kind,
      index,
      face,
      hidden: !face,
      x: e,
      y: f,
      width: width * Math.hypot(a, b),
      angle: (Math.atan2(b, a) * 180) / Math.PI,
    }
  }
  return [
    ...Array.from($('rivalHand').children, (n, i) => mark(n, 'rival', 208 * 1.73, null, i)),
    ...Array.from($('hand').children, (n, i) => mark(n, 'hand', 360, n.dataset.id, i)),
    mark($('stackTop'), 'deck', 208),
    mark($('playedCard'), 'serve', 360, serviceId),
  ]
}

// The screen printer is the same one as in the game. Both sides of a
// concealed card carry the club back, so no viewing angle can leak a face.
function sheet(mark) {
  const paper = document.createElement('div')
  paper.className = 'dealPaper'
  paper.dataset.slot = mark.kind
  const back = '<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>'
  const face = mark.face ? '<svg viewBox="0 0 360 520"><use href="#face-' + mark.face + '"/></svg>' : back
  paper.innerHTML = '<div>' + back + '</div><div>' + face + '</div><i></i><i></i><i></i><i></i>'
  const print = new CSS3DObject(paper)
  print.scale.setScalar(cardWidth / 360)
  return print
}

export function startDeal(stage, serviceId, cue, onFinish, nextSet = '') {
  const betweenSets = Boolean(nextSet)
  const marks = readMarks(serviceId)
  const plan = build(marks, innerWidth, innerHeight, betweenSets)
  const layer = document.createElement('div')
  layer.id = 'deal'
  layer.setAttribute('aria-hidden', 'true')
  const gym = document.createElement('div')
  gym.className = betweenSets ? 'dealCourt' : 'dealGym'
  layer.prepend(gym)
  stage.append(layer)
  // Each sheet is composited as a whole in dealing order. These CSS
  // renderers are DOM containers, not additional WebGL contexts. Splitting
  // depth here keeps a banked corner from slicing through the next sheet.
  const sheets = plan.items.map((item, i) => {
    const print = sheet(marks[i])
    item.add(print)
    const renderer = new CSS3DRenderer()
    layer.append(renderer.domElement)
    return { paper: print.element, renderer }
  })
  // Keep the CSS compositor in pixel-sized units, avoiding precision loss
  // on the sub-millimetre gaps between faces in a closed pack.
  const pixelsPerMetre = 4000
  const eye = plan.camera.clone()
  plan.scene.scale.setScalar(pixelsPerMetre)
  const normal = new Vector3()
  const light = new Vector3(-0.44, 0.6, 0.9).normalize()
  // Brush, split, flip, land. Follow each featured sheet across the stereo field.
  const beats = betweenSets
    ? [
        [0.05, 'hand0', 0.86],
        [0.18, 'rival1', 0.96],
        [0.42, 'deck', 0.75],
        [0.57, 'rival6', 1.11],
        [0.67, 'rival5', 1.38],
        [0.75, 'hand3', 1.24],
        [0.84, 'serve', 0.92],
        [1.01, 'rival6', 1.11],
        [1.18, 'hand2', 1.02],
        [1.41, 'hand5', 1.16],
        [1.65, 'hand6', 1.24],
        [1.82, 'serve', 0.94],
      ]
    : [
        [0.035, 'serve', 0.73],
        [0.185, 'deck', 0.86],
        [0.36, 'hand0', 0.95],
        [0.51, 'rival6', 1.09],
        [0.765, 'rival1', 0.84],
        [0.924, 'hand0', 1.07],
        [1.104, 'hand4', 1.19],
        [1.274, 'rival2', 0.96],
        [1.415, 'deck', 1.14],
        [1.535, 'hand3', 1.27],
        [1.665, 'hand6', 1.17],
        [1.825, 'serve', 0.91],
      ]
  const centre = new Vector3()
  let beat = 0
  const duration = plan.duration + (betweenSets ? 0.93 : 0)
  let title,
    settled = false
  if (betweenSets) {
    title = document.createElement('strong')
    title.id = 'newSet'
    title.textContent = nextSet
    title.setAttribute('role', 'status')
    stage.after(title)
  }

  function resize() {
    settled = false
    for (const { renderer } of sheets) renderer.setSize(innerWidth, innerHeight)
    const court = $('courtBounds').getBoundingClientRect()
    if (title) title.style.top = court.top + court.height / 2 + 'px'
    plan.resize(innerWidth, innerHeight, readMarks(serviceId), court.top + court.height / 2)
    eye.aspect = plan.camera.aspect
    eye.updateProjectionMatrix()
  }
  function render(fraction) {
    const seconds = fraction * duration
    const t = Math.min(plan.duration, seconds)
    const progress = t / plan.duration
    if (title) {
      const opacity = titleOpacity(seconds - plan.duration)
      title.style.opacity = opacity
      title.style.transform = `translate(-50%, -50%) skewX(-9deg) scale(${0.9 + opacity * 0.1})`
      if (settled) return
      settled = t === plan.duration
    }
    plan.at(t)
    eye.position.copy(plan.camera.position).multiplyScalar(pixelsPerMetre)
    const reveal = MathUtils.smoothstep(t, 0.38, 1.49)
    stage.style.setProperty(
      '--deck-arrival',
      betweenSets ? MathUtils.smoothstep(t, 1.5, 1.66) : MathUtils.smoothstep(t, 1.31, 1.55),
    )
    stage.style.setProperty('--serve-arrival', MathUtils.smoothstep(t, plan.duration - 0.2, plan.duration))
    gym.style.opacity = betweenSets ? 0.42 * Math.sin(Math.PI * progress) : 1 - reveal
    if (!betweenSets) gym.style.transform = 'scale(' + (1.04 + 0.14 * reveal) + ')'
    plan.scene.updateMatrixWorld()
    for (const [i, node] of plan.items.entries()) {
      normal.set(0, 0, 1).applyQuaternion(node.quaternion)
      if (normal.z < 0) normal.negate()
      const incidence = normal.dot(light)
      const lift = node.userData.lift
      const { paper, renderer } = sheets[i]
      const style = paper.style
      style.setProperty('--reflection', (Math.max(0, incidence) ** 9 * 0.55 * lift).toFixed(3))
      style.setProperty('--sweep', (35 + normal.x * 91 + normal.y * 86).toFixed(1) + '%')
      const mark = marks[i]
      const shade =
        mark.kind === 'hand' && mark.face
          ? 0.46 * MathUtils.smoothstep(t, plan.duration - 0.38, plan.duration)
          : 0
      style.setProperty('--shade', (Math.max(0, 0.66 - incidence) * 0.44 * lift + shade).toFixed(3))
      renderer.render(node, eye)
    }
    if (beat < beats.length && t >= beats[beat][0]) {
      const [, name, rate] = beats[beat++]
      const sheet = plan.scene.getObjectByName(name)
      plan.camera.updateMatrixWorld()
      const pan = centre.copy(sheet.position).project(plan.camera).x * 0.66
      cue('paper', { pan, rate })
    }
  }
  function finish() {
    title?.remove()
    layer.remove()
    stage.style.removeProperty('--deck-arrival')
    stage.style.removeProperty('--serve-arrival')
    stage.inert = false
    onFinish()
  }
  stage.inert = true
  resize()
  render(0)
  return { render, resize, finish, ms: duration * 1000 }
}
