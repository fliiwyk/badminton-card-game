import { nameOf } from '../gymnase/artwork'
import { zones } from '../src/game/engine'
import { inSentence } from './interval'
import { pointSummary, strokeCount } from './rallies'
import './replay.css'

const node = (tag, className, text = '') => {
  const element = document.createElement(tag)
  if (className) element.className = className
  element.textContent = text
  return element
}
const wonBy = ({ winner }, names) => 'Point pour ' + inSentence(names[winner])

// One tab per set, then one line per point with its score and decisive stroke.
export function pointList(points, names, chosen, choose) {
  const root = node('div', 'pointList')
  const tabs = node('div', 'statPeriod')
  tabs.setAttribute('role', 'group')
  tabs.setAttribute('aria-label', 'Points par set')
  const rows = node('ol', 'points')
  const line = (point, index) => {
    const item = node('li')
    const row = node('button', 'sub')
    const count = strokeCount(point)
    row.dataset.side = point.winner
    row.append(node('b', '', point.score.join(' – ')))
    const text = node('span')
    text.append(
      node('strong', '', pointSummary(point, names).title),
      node('small', '', wonBy(point, names) + ' · ' + count + (count > 1 ? ' coups' : ' coup')),
    )
    row.append(text)
    row.onclick = () => choose(index)
    item.append(row)
    return item
  }
  function show(set) {
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(Number(tab.dataset.set) === set))
    rows.replaceChildren(...points.flatMap((point, i) => (point.set === set ? [line(point, i)] : [])))
    rows.scrollTop = 0
  }
  for (const last of points.filter((point, i) => point.set !== points[i + 1]?.set)) {
    const tab = node('button', '', 'Set ' + last.set + ' · ' + last.score.join(' – '))
    tab.dataset.set = last.set
    tab.onclick = () => show(last.set)
    tabs.append(tab)
  }
  show(points[chosen]?.set ?? 1)
  root.append(tabs, rows)
  return root
}

// Text for a step, in the same words as during the match.
export function stepText({ player, face, draws }, names) {
  const name = names[player]
  if (face) return name + ' · ' + nameOf(face) + (face.to ? ' → ' + zones[face.to] : '')
  const who = name === 'Vous' ? 'Vous piochez' : (name === 'Ordinateur' ? 'L’ordinateur' : name) + ' pioche'
  return who + (draws > 1 ? ' ' + draws + ' cartes' : ' une carte')
}

// The strokes take the place of the hand, below the court.
export function rallyRail(stage, point, names, { list, again, next }) {
  const layer = node('div')
  layer.id = 'rally'
  layer.setAttribute('role', 'region')
  layer.setAttribute('aria-label', 'Revoir un point')
  const title = node('h2', '', 'Set ' + point.set + ' · Point ' + point.rank)
  const strokes = node('ol')
  for (const step of point.steps) {
    const chip = node('li', '', step.face ? nameOf(step.face) : step.draws > 1 ? step.draws + ' pioches' : 'Pioche')
    chip.dataset.side = step.player
    strokes.append(chip)
  }
  const caption = node('p')
  caption.setAttribute('role', 'status')
  const actions = node('nav')
  const button = (text, run, className) => {
    const element = node('button', className, text)
    element.onclick = run
    actions.append(element)
    return element
  }
  button('Liste des points', list)
  const repeat = button('Revoir', again)
  const forward = next && button('Point suivant', next, 'confirm')
  layer.append(title, strokes, caption, actions)
  stage.inert = true
  stage.after(layer)

  function mark(index) {
    Array.from(strokes.children).forEach((chip, i) => {
      chip.classList.toggle('played', i < index)
      if (i === index) chip.setAttribute('aria-current', 'step')
      else chip.removeAttribute('aria-current')
    })
    const chip = strokes.children[index]
    if (!chip) return
    strokes.scrollTop = chip.offsetTop - (strokes.clientHeight - chip.offsetHeight) / 2
    strokes.scrollLeft = chip.offsetLeft - (strokes.clientWidth - chip.offsetWidth) / 2
    caption.textContent = stepText(point.steps[index], names)
  }
  function end() {
    mark(point.steps.length)
    caption.replaceChildren(node('strong', '', wonBy(point, names)), ' · ' + pointSummary(point, names).detail)
    ;(forward ?? repeat).focus({ preventScroll: true })
  }
  return { mark, end, place: (top) => (layer.style.top = top + 'px'), remove: () => layer.remove() }
}
