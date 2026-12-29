import shuttleUrl from '../src/assets/render/shuttle.glb?url'
import { mountBoard, cardName, nameOf } from './artwork'
import { createCourt } from './flight'
import { createCardTable } from './card-motion'
import { setTable } from './sets'
import { difficultyPicker } from './difficulty'
import { levels } from '../src/game/opponent'
import {
  canChallenge,
  isRuling,
  cards,
  computer,
  drawsLeft,
  formats as matchFormats,
  newGame,
  options,
  play,
  plays,
  setCap,
  setWins,
  setNumber,
  step,
  winningOptions,
  winPointInHand,
  zones,
} from '../src/game/engine'
import { printOrder } from '../src/game/printed'
import { effects, family, label, shotName } from '../src/game/labels'
import { replies } from '../../backend/src/data/replies'
import { chime, unlock } from '../src/game/sound'
import notices from '../src/NOTICE.txt?raw'
import atkinson from './fonts/atkinson-hyperlegible-LICENSE.txt?raw'
import barlow from './fonts/barlow-condensed-LICENSE.txt?raw'
import './game.css'
import './bird.css'

const $ = (id) => document.getElementById(id)
mountBoard($('root'))
const court = createCourt(shuttleUrl)
const table = createCardTable()
const modal = $('modal'),
  stage = $('stage'),
  hand = $('hand'),
  content = $('content')
const player = ['Vous', 'Ordinateur']
let game = newGame(5, true),
  difficulty = 'intermediate',
  sound = true,
  quick = false,
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
let phase = 'waiting',
  hovered = null,
  galleryPage = 0
let waiting = null,
  raf = 0,
  previous = 0
const isHuman = () => phase === 'ready' && game.phase === 'rally' && game.turn === 0
const canDraw = () => isHuman() && !plays(game).length
const cue = (kind) => {
  if (sound) chime(kind)
}
const pose = (id, str) => $(id).setAttribute('transform', str)

function layout() {
  const aspect = innerWidth / innerHeight
  const narrow = aspect < 1.12
  const tall = aspect < 0.79
  const boardWidth = narrow ? 1240 : Math.min(2400, Math.max(1550, aspect * 1000))
  const baseHeight = Math.min(2850, Math.max(1000, boardWidth / aspect))
  const start = 800 - boardWidth / 2
  const viewBox = [start, 0, boardWidth, baseHeight].join(' ')
  stage.classList.toggle('compact', narrow)
  $('board').setAttribute('viewBox', viewBox)
  $('cardMotion').setAttribute('viewBox', viewBox)

  // Keep the opponent in the scoreboard band on desktop. The court is a
  // single uniform transform, shared by the lines, targets and 3D shuttle.
  const header = tall ? Math.min(392, Math.max(262, baseHeight * 0.15)) : 122
  const top = header + 16
  const zoom = narrow
    ? (boardWidth - 84) / 1128
    : Math.min((boardWidth - 370) / 1128, (baseHeight - 302 - top - 18) / 503)
  const courtWidth = 1128 * zoom
  const floorEnd = top + 503 * zoom + 18
  pose('headerBand', `translate(0 ${header - 77})`)
  pose('surface', `translate(800 ${top}) scale(${zoom}) translate(-800 -129)`)
  pose('mat', `translate(0 ${floorEnd - 652})`)
  const headerCenter = tall ? 68 : 60
  const cluster = tall ? 305 : narrow ? 173 : Math.min(boardWidth * 0.147, 287)
  const scoreScale = tall ? 1.06 : narrow ? 0.71 : 0.83
  const toolScale = tall ? 1.18 : narrow ? 0.91 : 1
  const uiX = 1600 - start - cluster
  pose('score', `translate(${start + cluster} ${headerCenter - 66 * scoreScale}) scale(${scoreScale})`)
  pose(
    'mark',
    `translate(${uiX - 98 * toolScale} ${headerCenter - 26 * toolScale}) scale(${toolScale * 0.81})`,
  )
  pose(
    'tools',
    `translate(${uiX} ${headerCenter + 31 * toolScale}) scale(${toolScale * 0.94}) translate(-1420 -39)`,
  )
  pose(
    'prompt',
    `translate(800 ${baseHeight - (tall ? 55 : narrow ? 38 : 29)}) scale(${tall ? 1.44 : narrow ? 1.15 : 1})`,
  )

  const sideWidth = (boardWidth - courtWidth) / 2
  const sideX = courtWidth / 2 + Math.min(sideWidth / 2, 174)
  const strip = narrow
    ? tall
      ? Math.min(290, baseHeight * 0.14)
      : Math.min(176, (baseHeight - floorEnd) * 0.32)
    : 0
  const centerY = narrow ? floorEnd + strip / 2 + 4 : top + zoom * 248
  const sideScale = Math.min(1.04, sideWidth / 225)
  table.configure({
    narrow,
    tall,
    boardWidth,
    baseHeight,
    header,
    strip,
    trayTop: floorEnd + strip,
    left: { x: narrow ? 310 : 800 - sideX, y: centerY, angle: 0, scale: narrow ? 1 : sideScale },
    right: {
      x: narrow ? 1143 : 800 + sideX,
      y: centerY,
      angle: 0,
      scale: narrow ? (tall ? 1.23 : 0.92) : Math.min(1.09, sideWidth / 205),
    },
  })
  // Keep the current frame anchored to the table even when paused.
  if (waiting?.render) waiting.render(Math.min(1, waiting.elapsed / waiting.ms))
  court.repaint()
}
function drawHand(ids) {
  hand.innerHTML = ids
    .map((id, i) => {
      const bonus = cards[id][0].move === 'winPoint'
      const available = isHuman() && (bonus ? winningOptions(game) : options(game, id)).length > 0
      return (
        '<g class="handCard button ' +
        (available ? 'playable' : 'muted') +
        '" data-id="' +
        id +
        '" role="button" aria-label="' +
        (i + 1) +
        ' · ' +
        cardName(id) +
        ', ' +
        (available ? (bonus ? 'à associer à un coup technique' : 'jouable') : 'indisponible') +
        '" tabindex="' +
        (isHuman() ? 0 : -1) +
        '"><g class="lift"><g transform="translate(-180 -257)"><rect class="edge" x="-5" y="-5" width="370" height="527" rx="18"/><use href="#face-' +
        id +
        '"/><rect class="shade" width="360" height="514" rx="15"/></g></g></g>'
      )
    })
    .join('')
  table.arrange()
  for (const node of hand.children) {
    const id = Number(node.dataset.id)
    const inspect = () => {
      if (isHuman() && !modal.open) {
        hovered = id
        highlight()
      }
    }
    const uninspect = () => {
      if (hovered === id) {
        hovered = null
        highlight()
      }
    }
    node.addEventListener('mouseenter', inspect)
    node.addEventListener('mouseleave', uninspect)
    node.addEventListener('focus', inspect)
    node.addEventListener('blur', uninspect)
    node.onclick = () => selectCard(id)
  }
}

function updateBoard({
  top = game.top,
  handIds = game.hands[0],
  rivalCount = game.hands[1].length,
  stock = game.deck.length,
  scores = game.scores,
} = {}) {
  $('board').setAttribute(
    'aria-label',
    'Badminton. Vous ' + scores[0] + ', Ordinateur ' + scores[1] + '. Partie en ' + game.goal + ' points.',
  )
  const wins = setWins(phase === 'point' ? game.sets : game.sets.slice(0, setNumber(game) - 1))
  scores.forEach((value, i) => {
    $('sets' + i).textContent = wins[i] + (wins[i] > 1 ? ' SETS' : ' SET')
    $('score' + i).textContent = value
    $('score' + i).setAttribute('font-size', value >= 10 ? '60' : '80')
  })
  $('goal').textContent = game.goal
  const name = nameOf(top)
  $('prevName').textContent = name
  table.show(top)
  table.showRival(rivalCount)
  const arrival = top.to ? zones[top.to] : top.move === 'joker' ? 'Mi-court' : 'Spéciale'
  $('arrival').textContent = arrival
  $('arrival').setAttribute('font-size', arrival.length > 13 ? 18 : 21)
  $('previous').setAttribute('aria-label', 'Dernier coup, ' + name + ', ' + arrival)
  $('pileCount').textContent = (canDraw() ? 'PIOCHER' : 'PIOCHE') + ' · ' + stock
  $('deck').classList.toggle('available', canDraw())
  $('deck').setAttribute('aria-label', canDraw() ? 'Piocher' : 'Voir la pioche')
  drawHand(handIds)
}
function message(text, button = false) {
  const el = $('prompt')
  $('status').textContent = text.toUpperCase()
  el.classList.toggle('button', button)
  if (button) {
    el.setAttribute('role', 'button')
    el.setAttribute('tabindex', '0')
    el.setAttribute('aria-label', text)
  } else {
    for (const attr of ['role', 'tabindex', 'aria-label']) el.removeAttribute(attr)
  }
  $('announce').textContent = text
}
function highlight() {
  if (!isHuman() || modal.open) return
  const f = hovered === null ? null : options(game, hovered)[0]
  court.show(game.top, game.turn, 1, f)
  if (canDraw()) {
    const n = drawsLeft(game)
    message('Piocher · ' + n + (n === 1 ? ' essai restant' : ' essais restants'), true)
  } else if (canChallenge(game.top)) {
    message(nameOf(game.top) + ' · Jouez Challenge OUT')
  } else if (hovered !== null && cards[hovered][0].move === 'winPoint') {
    message(
      winningOptions(game).length ? 'Associez Point gagnant à votre coup' : 'Aucun coup technique à associer',
    )
  } else if (f) {
    message(nameOf(f) + (f.to ? ' → ' + zones[f.to] : ''))
  } else if (hovered !== null) {
    message('Cette carte ne répond pas au coup')
  } else {
    message('À vous de jouer · Choisissez une carte dorée')
  }
}
function setPhase(value, view) {
  phase = value
  stage.dataset.phase = value
  stage.classList.toggle('flight', phase === 'flight')
  stage.classList.toggle('interactive', phase === 'ready')
  hovered = null
  updateBoard(view)
}

// Pause the timeline as well as the opponent while a dialog is open.
function schedule(ms, done, render) {
  cancelAnimationFrame(raf)
  waiting = { ms, elapsed: 0, done, render }
  resumeClock()
}
function resumeClock() {
  cancelAnimationFrame(raf)
  if (!waiting || modal.open) return
  previous = performance.now()
  raf = requestAnimationFrame(tick)
}
function tick(now) {
  if (!waiting || modal.open) return
  waiting.elapsed += Math.max(0, Math.min(100, now - previous))
  if (reduced && waiting.render) waiting.elapsed = waiting.ms
  previous = now
  const t = Math.min(1, waiting.elapsed / waiting.ms)
  waiting.render?.(t)
  if (t < 1) raf = requestAnimationFrame(tick)
  else {
    const finish = waiting.done
    waiting = null
    finish()
  }
}
function landed() {
  if (game.phase === 'let') {
    setPhase('point')
    message('Let · On rejoue l’échange')
    cue('click')
    schedule(reduced ? 80 : 490, showPoint)
    return
  }
  if (game.phase !== 'rally') {
    setPhase('point')
    message(game.server === 0 ? 'Point pour vous' : 'Point pour l’ordinateur')
    cue(game.server === 0 ? 'win' : 'lose')
    schedule(reduced ? 80 : 490, showPoint)
  } else if (game.turn === 1) {
    setPhase('opponent')
    message(game.draws ? 'L’ordinateur pioche…' : 'Au tour de l’ordinateur')
    schedule(reduced ? 240 : game.draws ? 520 : 770, () => submit(computer(game, difficulty)))
  } else {
    setPhase('ready')
    highlight()
  }
}
function receive(done = landed, view) {
  setPhase('flight', view)
  const f = game.top
  const draw = (t) => {
    if (!isRuling(f.move)) court.show(f, game.turn, t)
  }
  if (!f.from || reduced) {
    draw(1)
    done()
    return
  }
  message(f.winPoint !== undefined ? nameOf(f) : '')
  draw(0)
  const duration =
    f.move === 'smash' ? 620 : ['drive', 'block', 'rush', 'attack'].includes(f.move) ? 700 : 940
  schedule(duration, done, draw)
}

// Card motion shares the match clock with the shuttle. The engine is stepped
// once, while the table reveals the result in play, flight and draw order.
function moveCards(ms, render, done) {
  render(0)
  schedule(
    ms,
    () => {
      table.clear()
      done()
    },
    render,
  )
}
function submit(action) {
  const before = game
  const next = step(before, action)
  if (next === before) return
  closePanel(false)
  game = next
  if (before.phase === 'set') return receive()
  const source = before.hands[0],
    final = game.hands[0]
  const remaining = source.filter((id) => final.includes(id))
  const incoming = final.length - remaining.length
  // Only the number of cards drawn by the opponent is shown.
  const spent = action.type === 'play' ? (action.winPoint ? 2 : 1) : 0
  const away =
    before.turn === 1 && action.type !== 'next'
      ? Math.max(0, game.hands[1].length - before.hands[1].length + spent)
      : 0
  const rivalCount = game.hands[1].length - away
  const view = {
    handIds: remaining,
    rivalCount,
    stock: action.type === 'next' ? game.deck.length : before.deck.length,
    scores: before.scores,
  }
  function refill() {
    if (reduced || !(incoming || away)) {
      landed()
      return
    }
    setPhase('drawing', { handIds: remaining, rivalCount, scores: before.scores })
    message(away ? 'L’ordinateur pioche…' : '')
    cue('paper')
    const duration = (away ? 310 : action.type === 'draw' ? 550 : 425) + (incoming + away - 1) * 130
    moveCards(duration, table.deal(remaining, final, away), landed)
  }
  if (action.type === 'draw') {
    if (reduced) cue('click')
    refill()
    return
  }
  function strike() {
    if (game.top.from) cue('hit')
    else cue('click')
    receive(refill, view)
  }
  if (reduced || action.type === 'next') {
    strike()
    return
  }
  setPhase('placing', { ...view, top: before.top })
  message('')
  cue('paper')
  // Clear a hover preview without moving the shuttle before contact.
  court.show(before.top, before.turn, 1)
  const opponent = before.turn === 1
  const ms = (opponent ? 410 : 540) + (game.top.winPoint ? 110 : 0)
  moveCards(ms, table.place(game.top, source, remaining, opponent), strike)
}
function fresh(goal) {
  waiting = null
  cancelAnimationFrame(raf)
  table.clear()
  closePanel(false)
  game = newGame(goal)
  receive()
}
function selectCard(id) {
  if (!isHuman() || !game.hands[0].includes(id)) return
  const valid = options(game, id)
  if (quick && valid.length === 1 && valid[0].from && winPointInHand(game) === undefined) {
    submit(play(valid[0]))
    return
  }
  review(id)
}
function mainAction() {
  if (!isHuman()) return
  if (canDraw()) submit({ type: 'draw' })
  else if (hovered !== null) selectCard(hovered)
}

// Dialogs inspect the current match. All actual moves go through the engine.
function panel(view, title, id) {
  cancelAnimationFrame(raf)
  modal.dataset.view = view
  $('modalName').textContent = title
  $('close').hidden = view === 'point'
  $('enlarge').hidden = !id
  if (id) $('largeFace').setAttribute('href', '#face-' + id)
  content.replaceChildren()
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function closePanel(resume = true) {
  if (!modal.open) return
  modal.close()
  if (resume) {
    hovered = null
    if (isHuman()) highlight()
    resumeClock()
  }
}
function add(tag, text, parent = content) {
  const element = document.createElement(tag)
  element.textContent = text
  parent.appendChild(element)
  return element
}
function button(text, run, style = 'confirm', parent = content) {
  const el = add('button', text, parent)
  el.className = style
  el.onclick = run
  return el
}
function optionLine(f, active, bonus) {
  const from = f.from ? zones[f.from] + ' → ' + zones[f.to] : nameOf(f)
  const el = button('', () => submit(play(f, bonus)), 'choice')
  el.disabled = !active
  if (f.from) el.dataset.color = f.from.endsWith('Left') ? 'blue' : 'red'
  add('strong', (active ? 'Jouer · ' : '') + shotName(f.move, f.from, bonus), el)
  if (f.from) add('span', from, el)
  return el
}
function review(id) {
  const faces = cards[id]
  const isBonus = faces[0].move === 'winPoint'
  panel('card', cardName(id), id)
  if (faces[0].from && canChallenge(game.top)) {
    add('p', 'Seul un Challenge OUT déjà en main peut contrer ce coup.')
  } else if (faces[0].from) {
    add('p', 'Réception · ' + (game.top.to ? zones[game.top.to] : 'Mi-court au choix'))
  } else add('p', effects[faces[0].move])
  const valid = isBonus ? winningOptions(game) : options(game, id)
  const bonus = winPointInHand(game)
  // Both entry points submit exactly the same shot with its extra card.
  const renderChoices = (withBonus) => {
    content.querySelectorAll('.choice').forEach((el) => el.remove())
    return (isBonus ? valid : faces).map((f) => {
      const active = valid.includes(f)
      return optionLine(f, active, isBonus ? id : active && withBonus ? bonus : undefined)
    })
  }
  if (!isBonus && valid[0]?.from && bonus !== undefined) {
    toggle('Ajouter « Point gagnant »', false, renderChoices)
    add('p', 'Seul Challenge OUT peut contrer un coup gagnant.').className = 'hint'
  }
  const rows = renderChoices(false)
  if (!valid.length) {
    add(
      'p',
      canDraw()
        ? 'Aucun retour possible dans votre main. Piochez pour continuer.'
        : isBonus
          ? 'Vous n’avez aucun coup technique valable à associer.'
          : 'Cette carte ne permet pas de répondre à ce coup.',
    ).className = 'hint'
    if (canDraw()) button('Piocher', () => submit({ type: 'draw' }))
    else button('Retour à la main', () => closePanel(), 'sub')
  }
  rows.find((el) => !el.disabled)?.focus({ preventScroll: true })
}
function showPoint() {
  const won = game.server === 0,
    over = game.phase === 'over'
  const endSet = game.phase === 'set'
  const again = game.phase === 'let'
  panel(
    'point',
    over
      ? won
        ? 'Victoire !'
        : 'Défaite'
      : endSet
        ? won
          ? 'Set gagné !'
          : 'Set perdu'
        : again
          ? 'Let · On rejoue'
          : won
            ? 'Point pour vous !'
            : 'Point pour l’ordinateur',
  )
  add('div', (over || endSet ? setWins(game.sets) : game.scores).join(' – ')).className = 'bigScore'
  if (over || endSet) content.append(setTable(player, game.sets))
  add('p', game.pointReason)
  if (!over)
    add('p', (won ? 'Vous servez' : 'L’ordinateur sert') + (again ? ' de nouveau.' : ' au prochain échange.'))
  button(over ? 'Rejouer' : endSet ? 'Set suivant' : again ? 'Rejouer l’échange' : 'Échange suivant', () =>
    over ? fresh(game.goal) : submit({ type: 'next' }),
  ).focus({ preventScroll: true })
  if (over) button('Changer de format', () => formats(true), 'sub')
}
function inspectLast() {
  if (phase === 'placing' || phase === 'drawing') return
  const top = game.top
  panel('last', nameOf(top), top.id)
  add(
    'p',
    player[1 - game.turn] + ' · ' + (top.from ? zones[top.from] + ' → ' + zones[top.to] : label[top.move]),
  )
  if (top.winPoint !== undefined)
    add('p', 'Carte Point gagnant ajoutée. Seule la carte Challenge OUT peut contrer ce coup.')
  else if (!top.from) add('p', effects[top.move])
  else
    add(
      'p',
      'Retours possibles selon la zone · ' +
        replies[top.move].map((m) => family[m].toLowerCase()).join(', ') +
        '.',
    )
  button('Retour au match', () => closePanel())
  button('Historique', historyPanel, 'sub')
}
function pile() {
  if (phase === 'placing' || phase === 'drawing') return
  if (canDraw()) {
    submit({ type: 'draw' })
    return
  }
  panel('pile', 'Pioche')
  add('p', game.deck.length + ' cartes en réserve. Les quatre services circulent dans un paquet séparé.')
  add(
    'p',
    'Vous pouvez piocher quand aucune carte de votre main ne permet de répondre. Vous avez alors jusqu’à trois essais.',
  )
  button('Retour au match', () => closePanel())
}
function historyPanel() {
  panel('log', 'Historique')
  const list = add('ol', '')
  list.className = 'history'
  for (const entry of game.history.slice().reverse()) {
    const text =
      entry.move === 'point'
        ? 'Set ' + entry.set + ' · ' + entry.score
        : entry.move === 'draw'
          ? 'Pioche'
          : entry.move === 'let'
            ? 'Let · échange rejoué'
            : shotName(entry.move, entry.from, entry.winPoint) + (entry.zone ? ' · ' + zones[entry.zone] : '')
    const line = add('li', '', list)
    add('b', player[entry.player], line)
    add('span', text, line)
  }
  button('Retour au match', () => closePanel())
}
function gallery(index = 0) {
  galleryPage = (index + printOrder.length) % printOrder.length
  const id = printOrder[galleryPage],
    pair = cards[id]
  panel('gallery', cardName(id), id)
  add('p', 'Carte ' + (galleryPage + 1) + ' sur ' + printOrder.length)
  for (const f of pair) {
    if (f.from) {
      const row = add('p', nameOf(f) + ' · ' + zones[f.from] + ' → ' + zones[f.to])
      row.className = 'printRow ' + (f.from.endsWith('Left') ? 'blue' : 'red')
    } else add('p', effects[f.move])
  }
  const navigation = add('div', '')
  navigation.className = 'pages'
  button('← Précédente', () => gallery(galleryPage - 1), 'sub', navigation)
  button('Suivante →', () => gallery(galleryPage + 1), 'sub', navigation)
  const browse = add('select', '')
  browse.setAttribute('aria-label', 'Aller à la carte')
  printOrder.forEach((card, i) => {
    const entry = add('option', i + 1 + ' · ' + cardName(card), browse)
    entry.value = i
  })
  browse.value = galleryPage
  browse.onchange = () => gallery(Number(browse.value))
}
function rules() {
  panel('help', 'Comment jouer')
  add(
    'p',
    'Vous êtes à gauche, l’ordinateur à droite. Sur la carte, le coup part du bas. Suivez les pointillés du pion jusqu’au volant blanc.',
  )
  add(
    'p',
    'Survolez une carte bordée de doré pour voir la cible. Cliquez dessus et choisissez un retour autorisé depuis la zone où le volant vient de tomber.',
  )
  add(
    'p',
    'Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, votre adversaire marque. Pour gagner, remportez deux sets de ' +
      game.goal +
      ' points avec deux points d’avance. Le premier à ' +
      setCap(game.goal) +
      ' gagne le set, même avec un seul point d’avance.',
  )
  add(
    'p',
    'Pour jouer un slice gagnant, choisissez Slice et cochez « Ajouter Point gagnant ». Seul un Challenge OUT déjà en main peut le contrer.',
  )
  const spec = add('details', '')
  add('summary', 'Cartes spéciales', spec)
  for (const [move, text] of Object.entries(effects)) {
    const line = add('p', '', spec)
    add('b', label[move] + ' · ', line)
    line.append(text)
  }
  const rally = add('details', '')
  add('summary', 'Service et pioche', rally)
  add(
    'p',
    'Le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.',
    rally,
  )
  add(
    'p',
    'Après un coup, le jeu complète votre main uniquement si elle passe sous sept cartes. Sans retour possible, piochez jusqu’à trois fois, même avec dix cartes ou plus. Arrêtez dès que vous pouvez jouer.',
    rally,
  )
  add(
    'p',
    'Vous gardez toutes vos cartes en main d’un échange à l’autre. Si vous terminez avec neuf cartes, vous reprenez avec neuf. Seules les cartes jouées retournent sous leurs pioches respectives.',
    rally,
  )
  const detail = add('details', '')
  add('summary', 'Table des retours', detail)
  for (const [move, ls] of Object.entries(replies))
    add('p', family[move] + ' → ' + ls.map((m) => family[m]).join(', '), detail)
  add(
    'p',
    'Touches 1 à 9 puis 0 pour les cartes. Espace pour piocher ou poursuivre. Échap pour la pause.',
  ).className = 'hint'
  const license = add('details', '')
  add('summary', 'Licences', license)
  add('pre', [notices.split('\nreact\n')[0], atkinson, barlow].join('\n'), license)
  button('Retour au match', () => closePanel())
  button('Voir les 53 cartes', () => gallery(), 'sub')
}
function toggle(text, state, change) {
  const field = add('label', text)
  const input = add('input', '', field)
  input.type = 'checkbox'
  input.checked = state
  input.onchange = () => change(input.checked)
}
function formats(complete = false) {
  panel('formats', 'Nouvelle partie')
  if (!complete) add('p', 'Choisissez la durée du match. La partie en cours sera remplacée.')
  else $('close').hidden = true
  const selected = difficultyPicker(content, difficulty)
  const choices = add('div', '')
  choices.className = 'pages'
  for (const n of matchFormats)
    button(
      n + ' points',
      () => {
        difficulty = selected()
        fresh(n)
      },
      'sub',
      choices,
    )
  button('Annuler', complete ? showPoint : pause, 'sub')
}
function pause() {
  panel('pause', 'Temps mort')
  add('p', 'Solo · ' + levels[difficulty].name + ' · Set ' + setNumber(game) + ' · ' + game.goal + ' points')
  content.append(setTable(player, [...game.sets.slice(0, setNumber(game) - 1), game.scores]))
  toggle('Jouer en un clic si le choix est unique', quick, (value) => (quick = value))
  toggle('Réduire les animations', reduced, (value) => (reduced = value))
  button('Reprendre', () => closePanel())
  const row = add('div', '')
  row.className = 'pages'
  button('Historique', historyPanel, 'sub', row)
  button('Collection', () => gallery(), 'sub', row)
  button('Nouvelle partie', () => formats(), 'sub')
}
function dismiss() {
  if (modal.dataset.view === 'point') return
  if (modal.dataset.view === 'formats' && game.phase === 'over') {
    showPoint()
    return
  }
  closePanel()
}
modal.addEventListener('cancel', (e) => {
  e.preventDefault()
  dismiss()
})
modal.addEventListener('click', (e) => {
  if (e.target === modal) dismiss()
})
$('close').onclick = dismiss
$('info').onclick = rules
$('pause').onclick = pause
$('deck').onclick = pile
$('previous').onclick = inspectLast
$('prompt').onclick = mainAction
$('audio').onclick = () => {
  sound = !sound
  $('audio').setAttribute('aria-pressed', String(sound))
  $('audio').setAttribute('aria-label', sound ? 'Couper le son' : 'Activer le son')
  if (sound) {
    unlock()
    cue('click')
  }
}
document.addEventListener('pointerdown', () => {
  if (sound) unlock()
})
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return
  if (modal.open) {
    if (modal.dataset.view === 'gallery' && !e.target.matches('select')) {
      if (e.key === 'ArrowRight') gallery(galleryPage + 1)
      if (e.key === 'ArrowLeft') gallery(galleryPage - 1)
    }
    return
  }
  if (sound) unlock()
  if (e.key === 'Escape') {
    e.preventDefault()
    pause()
    return
  }
  if ((e.key === ' ' || e.key === 'Enter') && e.target.matches('[role=button]')) {
    e.preventDefault()
    e.target.onclick?.()
    return
  }
  if (!isHuman()) return
  if (e.key === ' ') {
    e.preventDefault()
    mainAction()
  }
  if (/^\d$/.test(e.key)) {
    const id = game.hands[0][(Number(e.key) || 10) - 1]
    if (id) selectCard(id)
  }
})
window.addEventListener('resize', layout)
layout()
receive()
