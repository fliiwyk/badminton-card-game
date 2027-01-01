import workshopPrompt from '../atelier/consigne.txt?raw'
import { cardName, nameOf } from '../gymnase/artwork'
import { createCardStage } from './card-stage'
import { frameBoard, usableScreen, watchEdges } from './safe-area'
import { contact } from './paper'
import { startDeal } from './deal'
import { firstService } from './toss'
import { ownColor } from './toss-scene'
import { pace } from './pace'
import { blockedCall, callBanner } from './call'
import { inSentence, moneytimeBanner, setBanner, setResult } from './interval'
import { createKickoff, opensMatch } from './kickoff'
import { prepareReview, startReview } from './review'
import { mount } from './skin'
import { describePoint, revealPoint } from './point'
import { matchPoints } from './rallies'
import { pointList, rallyRail } from './replay'
import { matchClock, matchPointLabel, matchStats, setStats, scoreState, startsMoneytime } from './result'
import { setTable } from '../gymnase/sets'
import { difficultyPicker } from '../gymnase/difficulty'
import { levels } from '../src/game/opponent'
import { icon } from './home'
import { premiere, seen } from './premiere'
import { onlineClub } from './online/client'
import { lessons, dealLesson, solves } from './lessons'
import outfit from './media/Outfit-LICENSE.txt?raw'
import { createCourt } from './court'
import { bindDrag } from './drag'
import { directShot, isThirdDraw, lastDrawFrame, lastDrawMs, reviewChoices } from './exchange'
import { shot } from './strokes'
import { createCardTable, pairDelay } from '../gymnase/card-motion'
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
  setNumber,
  setWins,
  step,
  winningOptions,
  zones,
} from '../src/game/engine'
import { printOrder } from '../src/game/printed'
import { effects, family, label, shotName } from '../src/game/labels'
import { replies } from '../../backend/src/data/replies'
import { chime, mute, unlock } from './sounds'
import { setHall } from './hall'
import { matchMusic, prepareMusic, reviewMusic, setMusic } from './soundtrack'
import credits from './media/sounds/credits.txt?raw'
import notices from '../src/NOTICE.txt?raw'
import atkinson from '../gymnase/fonts/atkinson-hyperlegible-LICENSE.txt?raw'
import barlow from '../gymnase/fonts/barlow-condensed-LICENSE.txt?raw'
import '../gymnase/game.css'
import '../gymnase/bird.css'
import { readMatch, updateMatch } from './save'
import { openTour } from './world/tour'
import { townIndex } from './world/stops'
import { careerProgress, circuit } from './career'
import trophy from './media/trophy.webp'
import './arena.css'
import './career.css'
import './result.css'
import './players.css'
import { setTheme, themePicker } from './themes'

const $ = (id) => document.getElementById(id)
mount()
const court = createCourt()
const cardStage = createCardStage()
const table = createCardTable(cardStage)
const modal = $('modal'),
  stage = $('stage'),
  hand = $('hand'),
  content = $('content')
const home = $('home')
let player = ['Vous', 'Ordinateur'],
  mode = 'solo',
  seat = 0,
  color = 0,
  lesson = 0,
  inMenu = true,
  suspended = false
const tour = careerProgress(() => localStorage)
const career = () => mode === 'career'
let round = 0
const storage = () => localStorage
let saved = readMatch(storage)
function checkpoint(finishing = false) {
  if (inMenu || online() || training() || (game.phase === 'over' && finishing !== true)) return
  saved = { mode, difficulty, game, round, color, elapsed: timer.elapsed() }
  updateMatch(storage, saved)
}
window.addEventListener('pagehide', checkpoint)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) checkpoint()
})
const online = () => mode === 'online'
const rivalName = () => (online() ? player[1] : 'l’ordinateur')
const serverText = () =>
  local()
    ? player[game.server] + ' sert'
    : game.server === 0
      ? 'Vous servez'
      : (online() ? player[1] : 'L’ordinateur') + ' sert'
const local = () => mode === 'duo'
const training = () => mode === 'training'
const caption = () =>
  career()
    ? 'Carrière · ' + circuit[round].rank
    : online()
      ? 'Duel en ligne'
      : local()
        ? 'Duel local'
        : training()
          ? 'Entraînement'
          : 'Solo · ' + levels[difficulty].name
const prefs = readPrefs()
let theme = setTheme(prefs.theme)
function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem('badminton-options')) || {}
  } catch {
    return {}
  }
}
function savePrefs() {
  document.body.classList.toggle('still', reduced)
  if (reduced) home.classList.remove('welcome')
  try {
    localStorage.setItem(
      'badminton-options',
      JSON.stringify({
        theme,
        sound,
        music,
        musicVolume,
        ambience,
        ambienceVolume,
        quick,
        reduced,
        difficulty,
      }),
    )
  } catch {
    /* File storage can be disabled. */
  }
}
function savedVolume(value, fallback) {
  return Number.isFinite(value) ? Math.max(1, Math.min(100, value)) : fallback
}
let game = newGame(5, true),
  difficulty = Object.hasOwn(levels, prefs.difficulty) ? prefs.difficulty : 'intermediate',
  sound = prefs.sound ?? true,
  music = prefs.music ?? true,
  musicVolume = savedVolume(prefs.musicVolume, 45),
  ambience = prefs.ambience ?? true,
  ambienceVolume = savedVolume(prefs.ambienceVolume, 20),
  quick = prefs.quick ?? true,
  reduced = prefs.reduced ?? matchMedia('(prefers-reduced-motion: reduce)').matches
let phase = 'waiting',
  hovered = null,
  galleryPage = 0
let courtCenter, trayTop, stopDrawBeat
let timer = matchClock()
let opening = null,
  replay = null
let waiting = null,
  raf = 0,
  previous = 0
const isHuman = () =>
  !inMenu && phase === 'ready' && (!online() || !club.busy()) && game.phase === 'rally' && game.turn === seat
const canDraw = () => isHuman() && !plays(game).length
const cue = (kind, motion) => {
  if (sound) return chime(kind, motion)
}
const pose = (id, str) => $(id).setAttribute('transform', str)

let launch = null
const starter = createKickoff(stage, startMatch)
const drag = bindDrag({
  cardSprite: cardStage.sprite,
  reduced: () => reduced,
  hand,
  court: $('courtBounds'),
  ready: () => isHuman() && !modal.open,
  drop: selectCard,
  preview(id, over) {
    hovered = id
    highlight()
    if (id === null) return
    const action = directShot(game, id, quick) ? 'jouer' : 'choisir'
    message(over ? 'Relâchez pour ' + action : 'Déposez la carte sur le terrain')
  },
})

const readEdges = watchEdges(() => layout())
function layout() {
  drag.cancel()
  const edges = readEdges()
  const screen = usableScreen(innerWidth, innerHeight, edges)
  const aspect = screen.width / screen.height
  const narrow = aspect < 1.12
  const tall = aspect < 0.79
  const boardWidth = narrow ? 1240 : Math.min(2400, Math.max(1550, aspect * 1000))
  const baseHeight = Math.min(2850, Math.max(1000, boardWidth / aspect))
  const start = 800 - boardWidth / 2
  const { unit, midY, viewBox } = frameBoard({ boardWidth, baseHeight }, screen, edges)
  stage.classList.toggle('compact', narrow)
  $('board').setAttribute('viewBox', viewBox)

  // Keep the opponent in the scoreboard band on desktop. The court is a
  // single uniform transform, shared by the lines, targets and 3D shuttle.
  const header = tall ? Math.min(392, Math.max(262, baseHeight * 0.15)) : 122
  const top = header + 16
  const zoom = narrow
    ? (boardWidth - 84) / 1128
    : Math.min((boardWidth - 370) / 1128, (baseHeight - 302 - top - 18) / 503)
  const courtWidth = 1128 * zoom
  courtCenter = { x: 800, y: top + zoom * 248 }
  const floorEnd = top + 503 * zoom + 18
  pose('headerBand', `translate(0 ${header - 77})`)
  pose('surface', `translate(800 ${top}) scale(${zoom}) translate(-800 -129)`)
  pose('mat', `translate(0 ${floorEnd - 652})`)
  const headerCenter = tall ? 96 : 60
  const cluster = tall ? 305 : narrow ? 173 : Math.min(boardWidth * 0.147, 287)
  const scoreScale = tall ? 1.4 : narrow ? 0.84 : 0.86
  const toolScale = tall ? 1.42 : narrow ? 0.91 : 1
  const uiX = 1600 - start - cluster
  pose(
    'score',
    `translate(${start + 176 * scoreScale + (tall ? 24 : 34)} ${headerCenter - 65 * scoreScale}) scale(${scoreScale})`,
  )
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
  trayTop = floorEnd + strip
  const centerY = narrow ? floorEnd + strip / 2 + 4 : top + zoom * 248
  const sideScale = Math.min(1.04, sideWidth / 225)
  table.configure({
    narrow,
    tall,
    boardWidth,
    baseHeight,
    unit,
    midY,
    header,
    headerTop: tall ? 190 : 0,
    strip,
    trayTop,
    left: { x: narrow ? 310 : 800 - sideX, y: centerY, angle: 0, scale: narrow ? 1 : sideScale },
    right: {
      x: narrow ? 1143 : 800 + sideX,
      y: centerY,
      angle: 0,
      scale: narrow ? (tall ? 1.23 : 0.92) : Math.min(1.09, sideWidth / 205),
    },
  })
  // Keep the current frame anchored to the table even when paused.
  if ($('prevName').textContent) sizeLast()
  opening?.resize?.()
  court.resize()
  if (phase === 'kickoff') starter.place(game.server)
  if (waiting?.render) waiting.render(Math.min(1, waiting.elapsed / waiting.ms))
}
function makeHandCard(id) {
  const node = document.createElementNS(hand.namespaceURI, 'g')
  node.dataset.id = id
  node.setAttribute('role', 'button')
  node.classList.add('handCard', 'button')
  // Keep the bottom edge clickable while the face lifts away from it.
  node.innerHTML = `<rect x="-180" y="-257" width="360" height="514" fill="transparent"/>
    <g class="lift"><g transform="translate(-180 -257)">
      <rect class="edge" x="-5" y="-5" width="370" height="527" rx="22"/>
      <use href="#face-${id}"/>
      <rect class="shade" width="360" height="514" rx="20"/>
      <rect class="glint" width="360" height="514" rx="20" fill="url(#varnish)"/>
    </g></g>`
  let rect
  const inspect = () => {
    if (isHuman() && !modal.open && !drag.active() && hovered !== id) {
      hovered = id
      highlight()
    }
  }
  const uninspect = () => {
    rect = null
    if (hovered === id && !drag.active()) {
      hovered = null
      highlight()
    }
  }
  node.addEventListener('mouseenter', inspect)
  node.addEventListener('mouseleave', uninspect)
  node.addEventListener('focus', inspect)
  node.addEventListener('blur', uninspect)
  node.onpointermove = (ev) => {
    if (reduced || drag.active() || ev.pointerType !== 'mouse') return
    rect ??= node.getBoundingClientRect()
    const tilt = 4 * ((ev.clientX - rect.x) / rect.width - 0.5)
    node.style.setProperty('--tip', Math.max(-2, Math.min(2, tilt)) + 'deg')
  }
  node.onclick = () => selectCard(id)
  return node
}

function drawHand(ids, slots) {
  // Retain the SVG instances across placement, flight and draw. Remove spent
  // cards first so the remaining nodes keep their identity and focus.
  const active = isHuman()
  for (const node of Array.from(hand.children)) {
    if (!ids.includes(Number(node.dataset.id))) node.remove()
  }
  ids.forEach((id, i) => {
    let node = hand.children[i]
    if (Number(node?.dataset.id) !== id) {
      node = hand.querySelector(`[data-id="${id}"]`) ?? makeHandCard(id)
      hand.insertBefore(node, hand.children[i] ?? null)
    }
    const bonus = cards[id][0].move === 'winPoint'
    const available = active && (bonus ? winningOptions(game) : options(game, id)).length > 0
    node.classList.toggle('playable', available)
    node.classList.toggle('muted', !available)
    const hint = available ? (bonus ? 'à associer à un coup technique' : 'jouable') : 'indisponible'
    node.setAttribute('aria-label', `${i + 1} · ${cardName(id)}, ${hint}`)
    node.setAttribute('tabindex', active ? 0 : -1)
  })
  table.arrange(slots)
}

function sizeLast() {
  const name = $('prevName').textContent
  const compact = stage.classList.contains('compact')
  $('prevName').setAttribute('font-size', Math.min(compact ? 43 : 27, (compact ? 755 : 258) / name.length))
}
function updateBoard({
  top = game.top,
  handIds = game.hands[seat],
  slots = handIds.length,
  rivalCount = game.hands[1 - seat].length,
  stock = game.deck.length,
  scores = game.scores,
  sets,
} = {}) {
  const side = training() || phase === 'point' ? '' : scoreState(scores, game.goal)
  // The reducer may already know the result while the shuttle is flying.
  const index = sets ? sets.length : setNumber(game) - 1
  const wins = setWins(sets ?? (phase === 'point' ? game.sets : game.sets.slice(0, index)))
  stage.dataset.match = side
  stage.toggleAttribute('data-extra', !training() && Math.min(...scores) >= game.goal - 1)
  $('score').classList.toggle('practice', training())
  const progress = training() ? '' : 'Set ' + (index + 1) + '. Sets gagnés ' + wins.join(' à ') + '.'
  $('board').setAttribute(
    'aria-label',
    `${player[0]} ${scores[0]}, ${player[1]} ${scores[1]}. ${caption()}. ${progress} ${matchPointLabel(side, player, wins, game.goal)}`.trim(),
  )
  scores.forEach((value, i) => {
    const name = $('name' + i)
    name.textContent = player[i]
    name.setAttribute('font-size', online() && i === 1 ? Math.min(27, 245 / player[i].length) : 27)
    $('sets' + i).textContent = wins[i]
    $('score' + i).textContent = value
  })
  $('goal').textContent = training() ? lesson + 1 : game.goal
  $('goal').nextElementSibling.textContent = training() ? ' / 3' : ' PTS'
  const name = nameOf(top)
  $('prevName').textContent = name
  table.show(top)
  table.showRival(rivalCount)
  $('rivalHand').setAttribute('aria-label', player[1 - seat] + ' · ' + rivalCount + ' cartes face cachée')
  sizeLast()
  const arrival = top.to ? zones[top.to] : top.move === 'joker' ? 'Mi-court' : 'Spéciale'
  $('arrival').textContent = arrival
  $('arrival').setAttribute('font-size', arrival.length > 13 ? 18 : 21)
  $('previous').setAttribute('aria-label', 'Dernier coup, ' + name + ', ' + arrival)
  $('pileCount').textContent = (canDraw() ? 'PIOCHER' : 'PIOCHE') + ' · ' + stock
  $('deck').classList.toggle('available', canDraw())
  $('deck').setAttribute('aria-label', canDraw() ? 'Piocher' : 'Voir la pioche')
  drawHand(handIds, slots)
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
  // Repeating a caption must not make a screen reader say it twice.
  if ($('announce').textContent !== text) $('announce').textContent = text
}
function highlight() {
  if (!isHuman() || modal.open) return
  const f = hovered === null ? null : options(game, hovered)[0]
  court.show(game.top, game.turn, 1, f)
  if (canDraw()) {
    const n = drawsLeft(game)
    const count = n + (n === 1 ? ' essai restant' : ' essais restants')
    const last = game.lets?.[seat] ? 'Dernier essai avant Let' : 'Dernière chance'
    message('Piocher · ' + (game.draws === 2 ? last : count), true)
  } else if (canChallenge(game.top)) {
    message(nameOf(game.top) + ' · Jouez Challenge OUT')
  } else if (game.top.move === 'joker' && hovered === null) {
    message('Joker · Repartez du mi-court gauche ou droit')
  } else if (hovered !== null && cards[hovered][0].move === 'winPoint') {
    message(
      winningOptions(game).length ? 'Associez Point gagnant à votre coup' : 'Aucun coup technique à associer',
    )
  } else if (f) {
    message(nameOf(f) + (f.to ? ' → ' + zones[f.to] : ''))
  } else if (hovered !== null) {
    message('Cette carte ne répond pas au coup')
  } else {
    message(
      training()
        ? lessons[lesson].hint
        : local()
          ? player[seat] + ' · ' + (seat ? 'Camp droit' : 'Camp gauche') + ' · À vous de jouer'
          : 'Jouez une carte dorée par clic ou glisser-déposer',
    )
  }
}
let hallPreview
function syncHall() {
  const panelOpen = modal.open && !['card', 'bonus'].includes(modal.dataset.view)
  const reviewing =
    !['moneytime', 'replay'].includes(phase) && (isRuling(game.top.move) || game.top.move === 'serveOut')
  const onCourt =
    !inMenu &&
    !training() &&
    !panelOpen &&
    !reviewing &&
    !['opening', 'waiting', 'handoff', 'challenge'].includes(phase) &&
    !stage.classList.contains('lastDraw')
  const audible = sound && ambience && !document.hidden && (onCourt || hallPreview)
  const finish = phase === 'point' && ['set', 'over'].includes(game.phase)
  const scene = phase === 'moneytime' ? 'moneytime' : finish ? game.phase : 'play'
  setHall(audible ? ambienceVolume : 0, onCourt ? scene : 'play')
}
function stopHallPreview() {
  clearTimeout(hallPreview)
  hallPreview = null
}
function syncMatch() {
  stopHallPreview()
  syncHall()
  const playing =
    !inMenu &&
    !training() &&
    !document.hidden &&
    !['opening', 'kickoff', 'point', 'moneytime', 'handoff', 'waiting', 'replay'].includes(phase) &&
    (!modal.open || ['card', 'bonus'].includes(modal.dataset.view))
  timer.run(playing)
  // Keep the music continuous as the screen passes between players.
  matchMusic(!inMenu && Boolean(stage.dataset.match))
}
document.addEventListener('visibilitychange', syncMatch)

function setPhase(value, view) {
  phase = value
  stage.dataset.phase = value
  stage.classList.remove('lastDraw')
  stage.classList.toggle('flight', phase === 'flight')
  stage.classList.toggle('interactive', phase === 'ready')
  hovered = null
  updateBoard(view)
  syncMatch()
}

// The last point of a set is part of the timeline. All interactive dialogs pause it.
function canTick() {
  return waiting && !inMenu && (!modal.open || modal.hasAttribute('data-set'))
}
function schedule(ms, done, render) {
  cancelAnimationFrame(raf)
  waiting = { ms, elapsed: 0, done, render }
  resumeClock()
}
function resumeClock() {
  cancelAnimationFrame(raf)
  if (!canTick()) return
  previous = performance.now()
  raf = requestAnimationFrame(tick)
}
function tick(now) {
  if (!canTick()) return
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
// The first deuce of a set is announced between the point and its recap.
function settle() {
  if (training() || !startsMoneytime(game.scores, game.goal)) return showPoint(true)
  setPhase('moneytime')
  message('')
  opening = moneytimeBanner(stage, game.scores, reduced, () => {
    opening = null
    setPhase('point')
    showPoint(true)
  })
  schedule(opening.ms, opening.finish, opening.render)
}
function landed(pointSignalled = false) {
  if (training() && game.turn === 1) {
    setPhase('point')
    message('')
    const ok = solves(lesson, game.top)
    cue(ok ? 'win' : 'click')
    schedule(reduced ? 30 : 350, () => lessonResult(ok))
    return
  }
  // Announce a blocked player as soon as the last card is known.
  const call = blockedCall(game, player)
  if (call) {
    setPhase('point')
    message('')
    call.lost = !local() && call.side === 0
    opening = callBanner(stage, call, cue, reduced, () => {
      opening = null
      if (call.kind === 'let') showPoint(true)
      else settle()
    })
    schedule(opening.ms, opening.finish, opening.render)
    return
  }
  if (game.phase !== 'rally') {
    setPhase('point')
    message(
      local()
        ? 'Point pour ' + player[game.server]
        : game.server === 0
          ? 'Point pour vous'
          : 'Point pour ' + rivalName(),
    )
    if (!pointSignalled) cue(local() || game.server === 0 ? 'win' : 'lose')
    schedule(reduced ? 50 : 680, settle)
  } else if (local() && game.turn !== seat) {
    handoff()
  } else if (online() && game.turn === 1) {
    setPhase('opponent')
    message(game.draws ? player[1] + ' pioche…' : 'Au tour de ' + player[1])
  } else if (!local() && game.turn === 1) {
    setPhase('opponent')
    message(game.draws ? 'L’ordinateur pioche…' : 'Au tour de l’ordinateur')
    schedule(game.draws ? pace.draw : reduced ? pace.still : pace.think, () =>
      submit(computer(game, career() ? circuit[round].level : difficulty)),
    )
  } else {
    setPhase('ready')
    highlight()
  }
}
function finishReview() {
  if (!replay) return
  const pointSignalled = replay.finish()
  replay = null
  reviewMusic(false)
  return pointSignalled
}
function skipReview() {
  if (!replay || modal.open) return
  cancelAnimationFrame(raf)
  const finish = waiting.done
  waiting = null
  finish()
}

// Name the author and the target of a stroke that the player has to read.
function strokeText(f) {
  const hitter = 1 - game.turn
  const service = f.move === 'short_serv' || f.move === 'long_serv'
  if (hitter === seat && !service) return f.winPoint !== undefined ? nameOf(f) : ''
  return player[hitter] + ' · ' + nameOf(f) + (f.to ? ' → ' + zones[f.to] : '')
}
// The very first service of a match waits for a press on the server's base.
function kickoff(serve) {
  if (!opensMatch(game, training())) return serve()
  court.show(game.top, game.turn, 0)
  setPhase('kickoff')
  message(serverText() + ' · Appuyez sur Jouer')
  launch = serve
  starter.place(game.server)
  starter.focus()
}
function startMatch() {
  if (phase !== 'kickoff' || inMenu || modal.open) return
  cue('click')
  const serve = launch
  launch = null
  serve()
}
// Rulings and service faults cut to the umpire's replay. Without it, the card
// and the recap are enough to tell the result.
function umpire(f, stroke, previousShot, winner, done) {
  const serviceFault = stroke.kind === 'serveOut'
  if (reduced || !(serviceFault || isRuling(stroke.kind))) return false
  if (!serviceFault) court.paint(stroke, 1)
  message('')
  const kind = serviceFault ? previousShot.move : stroke.challenged.kind
  const ruling = f.call && { call: f.call, effect: 'Point pour ' + inSentence(player[winner]) }
  replay = startReview(stage, nameOf(previousShot), kind, cue, skipReview, stroke.kind, ruling)
  if (!replay) return false
  reviewMusic(true)
  schedule(
    replay.ms,
    () => {
      const pointSignalled = finishReview()
      if (serviceFault) court.paint(stroke, 1)
      done(pointSignalled)
    },
    replay.render,
  )
  return true
}
function receive(done = landed, view, previousShot) {
  // The player has already seen who serves when the match starts by hand.
  const lead = phase === 'kickoff' ? pace.launch : pace.serve
  setPhase('flight', view)
  const f = game.top
  const stroke = shot(f, game.turn, previousShot)
  const draw = (t) => court.paint(stroke, t)
  if (umpire(f, stroke, previousShot, game.server, done)) return
  const hit = () => {
    if (stroke.start) cue('racket', stroke)
    else if (stroke.kind === 'joker') cue('click')
  }
  if (!stroke.ms || reduced) {
    hit()
    draw(1)
    done()
    return
  }
  message(strokeText(f))
  draw(0)
  const fly = () => {
    hit()
    schedule(stroke.ms, done, draw)
  }
  // Leave time to see who serves, and where, before the first stroke.
  if (f.move === 'short_serv' || f.move === 'long_serv') schedule(lead, fly)
  else fly()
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
function silenceDraw() {
  stopDrawBeat?.()
  stopDrawBeat = undefined
}
function lastDraw(remaining, final, away) {
  stage.classList.add('lastDraw')
  syncHall()
  message(away ? 'Dernière pioche de ' + rivalName() : 'Dernière pioche')
  const deal = table.deal(remaining, final, away, (start, end, t) =>
    lastDrawFrame(start, end, courtCenter, t, Boolean(away)),
  )
  const pulseAt = away ? 0.18 : 0.25
  let pulsed = false
  moveCards(
    away ? 980 : lastDrawMs,
    (t) => {
      deal(t)
      if (!pulsed && t >= pulseAt && t < 0.4) {
        pulsed = true
        stopDrawBeat = cue('heartbeat', 0)
      }
    },
    () => {
      silenceDraw()
      landed()
    },
  )
}
function submit(action) {
  if (online()) return club.send(action)
  applyMove(action, step(game, action))
}

function applyMove(action, next) {
  const before = game
  if (next === before) return
  const drop = drag.take(before.turn === seat ? action.card : undefined)
  closePanel(false)
  game = next
  checkpoint(true)
  if (before.phase === 'set') {
    openSet()
    return
  }
  const source = before.hands[seat],
    final = game.hands[seat]
  const remaining = source.filter((id) => final.includes(id))
  // Reserve the incoming slot at the end of the row while a stroke flies.
  // The hand closes the gap once, without re-centring on the refill.
  const slots = action.type === 'play' ? final.length : remaining.length
  const incoming = final.length - remaining.length
  // Only the number of cards drawn by the opponent is shown.
  const spent = action.type === 'play' ? (action.winPoint ? 2 : 1) : 0
  const away =
    before.turn !== seat && action.type !== 'next'
      ? Math.max(0, game.hands[1 - seat].length - before.hands[1 - seat].length + spent)
      : 0
  const rivalCount = game.hands[1 - seat].length - away
  const view = {
    handIds: remaining,
    slots,
    rivalCount,
    stock: action.type === 'next' ? game.deck.length : before.deck.length,
    scores: before.scores,
  }
  function refill(pointSignalled = false) {
    if (reduced || !(incoming || away)) {
      landed(pointSignalled)
      return
    }
    setPhase('drawing', { handIds: remaining, slots, rivalCount, scores: before.scores })
    if (game.top.move !== 'serveOut') cue('draw')
    if (isThirdDraw(before, action)) {
      lastDraw(remaining, final, away)
      return
    }
    message(away ? (online() ? player[1] : 'L’ordinateur') + ' pioche…' : '')
    const duration = (action.type === 'draw' ? 550 : away ? 310 : 425) + (incoming + away - 1) * 130
    moveCards(duration, table.deal(remaining, final, away), () => landed(pointSignalled))
  }
  if (local() && action.type === 'next' && game.turn !== seat) {
    handoff(true, before.scores)
    return
  }
  if (action.type === 'draw') {
    if (reduced) cue('click')
    refill()
    return
  }
  function strike() {
    receive(refill, view, before.top)
  }
  if (reduced || action.type === 'next') {
    strike()
    return
  }
  const replayCard = isRuling(game.top.move) || game.top.move === 'serveOut'
  setPhase('placing', { ...view, top: before.top })
  message('')
  cue('paper')
  // Clear a hover preview without moving the shuttle before contact.
  court.show(before.top, before.turn, 1)
  const opponent = before.turn !== seat
  const travel = opponent ? pace.place : drop?.dragged ? 365 : 540
  const ms = replayCard ? 600 : travel + (game.top.winPoint ? 110 : 0)
  const place = table.place(game.top, source, remaining, opponent, drop)
  const firstContact = (1 - pairDelay) * contact
  const contacts = game.top.winPoint ? [firstContact, pairDelay + firstContact] : [contact]
  let placed = 0
  moveCards(
    ms,
    (t) => {
      place(t)
      if (placed < contacts.length && t >= contacts[placed]) {
        placed++
        cue('place', { rate: placed === 1 && contacts.length === 2 ? 1.16 : 1 })
      }
    },
    () => {
      if (!replayCard && opponent) {
        // Show the card and its target before the shuttle leaves.
        setPhase('flight', view)
        message(strokeText(game.top))
        schedule(pace.read, strike)
        return
      }
      if (!replayCard || reduced) return strike()
      // The flip is over. Keep the actual discard face, pre-point score and
      // previous trajectory readable before the replay wipes over the table.
      setPhase('challenge', view)
      prepareReview(game.top.move)
      schedule(game.top.move === 'serveOut' ? 770 : 1050, strike)
    },
  )
}
function fresh(goal, nextMode = mode, index = 0, level = difficulty, closeMap) {
  if (nextMode === 'training') return startGame(dealLesson(index), nextMode, index)
  firstService({ duo: nextMode === 'duo', reduced, cue }, (server, _, picked) => {
    closeMap?.()
    if (nextMode === 'career') round = index
    else {
      difficulty = level
      savePrefs()
    }
    startGame(newGame(goal, false, server), nextMode, 0, undefined, false, 0, picked)
  })
}
function startGame(next, nextMode, index, room, reconnect = false, elapsed = 0, picked = 0) {
  finishReview()
  waiting = null
  cancelAnimationFrame(raf)
  table.clear()
  closePanel(false)
  mode = nextMode
  lesson = index
  seat = 0
  color = picked === 1 ? 1 : 0
  document.documentElement.dataset.colors = color ? 'orange' : 'violet'
  player = local() ? ['Joueur 1', 'Joueur 2'] : ['Vous', 'Ordinateur']
  if (room) player[1] = room.seat ? room.host : room.guest
  game = next
  timer = matchClock(elapsed)
  showStage()
  checkpoint()
  if (reconnect) {
    setPhase('waiting', local() ? { handIds: [] } : undefined)
    restCourt()
    if (room?.accepted) return awaitOpponent()
    if (local() && game.phase === 'rally') return handoff()
    if (game.phase === 'rally') return landed()
    setPhase('point', local() ? { handIds: [] } : undefined)
    return showPoint()
  }
  if (training()) return lessonBrief()
  openSet()
}
// Without the previous stroke, a ruling has no trajectory to show.
function restCourt() {
  if (!isRuling(game.top.move)) court.show(game.top, game.turn)
  else court.paint({ kind: 'waiting' }, 1)
}
function openSet() {
  const serve = () => {
    opening = null
    if (local()) handoff(true)
    else kickoff(receive)
  }
  if (reduced) return serve()
  court.show(game.top, game.turn, 0)
  setPhase('opening', local() ? { handIds: [] } : {})
  if (local()) {
    // Anonymous landing slots until the first player has the screen.
    hand.innerHTML = '<g></g>'.repeat(game.hands[seat].length)
    table.arrange()
  }
  message('')
  const next = game.sets.length ? (game.sets.length === 1 ? 'Deuxième set' : 'Set décisif') : ''
  opening = startDeal(stage, game.top.id, cue, serve, next)
  schedule(opening.ms, opening.finish, opening.render)
}
function selectCard(id) {
  if (!isHuman() || modal.open || !game.hands[seat].includes(id)) return
  const face = directShot(game, id, quick)
  if (face) submit(play(face))
  else review(id)
}
function mainAction() {
  if (!isHuman()) return
  if (canDraw()) submit({ type: 'draw' })
  else if (hovered !== null) selectCard(hovered)
}

// Dialogs inspect the current match. All actual moves go through the engine.
function panel(view, title, id) {
  cancelAnimationFrame(raf)
  replay?.silence()
  if (view !== 'card' && view !== 'bonus') drag.cancel()
  silenceDraw()
  $('pointCards')?.remove()
  modal.dataset.view = view
  modal.toggleAttribute('data-set', view === 'point' && game.phase === 'set')
  modal.toggleAttribute('data-final', view === 'point' && game.phase === 'over')
  $('modalName').textContent = title
  $('close').hidden = ['point', 'handoff', 'brief', 'result', 'gift'].includes(view)
  $('enlarge').hidden = !id
  if (id) $('largeFace').setAttribute('href', '#face-' + id)
  content.replaceChildren()
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  syncMatch()
}
function closePanel(resume = true) {
  if (!modal.open) return
  modal.close()
  if (resume) drag.restore()
  stopHallPreview()
  if (inMenu) syncHall()
  $('pointCards')?.remove()
  modal
    .querySelector('section')
    .getAnimations?.()
    .forEach((a) => a.cancel())
  if (resume && !inMenu) {
    syncMatch()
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
function trajectory(face) {
  return zones[face.from] + ' → ' + zones[face.to]
}
function askBonus(face, bonus) {
  panel('bonus', 'Jouer Point gagnant ?', bonus)
  const shot = add('p', '')
  shot.className = 'selectedShot'
  add('strong', label[face.move], shot)
  add('span', trajectory(face), shot)
  add('p', 'Seul un Challenge OUT peut contrer un coup gagnant.').className = 'hint'
  button('Oui, jouer les deux cartes', () => submit(play(face, bonus)))
  button('Non, garder Point gagnant', () => submit(play(face)), 'sub')
  modal.focus({ preventScroll: true })
}
function review(id) {
  const { faces, isBonus, bonus } = reviewChoices(game, id)
  if (faces.length === 1 && bonus !== undefined) return askBonus(faces[0], bonus)
  const [first] = cards[id]
  panel('card', cardName(id), id)
  if (first.from && canChallenge(game.top)) {
    add('p', 'Seul un Challenge OUT déjà en main peut contrer ce coup.')
  } else if (first.from) {
    add('p', 'Réception · ' + (game.top.to ? zones[game.top.to] : 'Mi-court au choix'))
  } else add('p', effects[first.move])
  const rows = faces.map((face) => {
    const attached = isBonus ? id : undefined
    const choose = () => (bonus !== undefined ? askBonus(face, bonus) : submit(play(face, attached)))
    const row = button('', choose, 'choice')
    const verb = bonus !== undefined ? 'Choisir' : 'Jouer'
    add('strong', verb + ' · ' + shotName(face.move, face.from, attached), row)
    if (face.from) {
      row.dataset.color = face.from.endsWith('Left') ? 'blue' : 'red'
      add('span', trajectory(face), row)
    }
    return row
  })
  if (!faces.length) {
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
  rows[0]?.focus({ preventScroll: true })
}
function showPoint(animate = false) {
  const won = game.server === 0,
    over = game.phase === 'over',
    endSet = game.phase === 'set',
    again = game.phase === 'let',
    wins = setWins(game.sets)
  let title = won ? 'Point pour vous !' : 'Point pour ' + rivalName()
  if (over && !online() && !training()) {
    saved = null
    updateMatch(storage, null)
  }
  if (over) title = won ? 'Victoire !' : 'Défaite'
  const champion = over && won && career() && round === circuit.length - 1
  $('modalName').classList.toggle('worldTitle', champion)
  if (over && career()) {
    tour.finish(round, wins)
    if (champion) title = 'Champion du monde !'
  }
  if (local()) {
    const name = player[game.server]
    title = over ? name + ' gagne !' : 'Point pour le ' + name.toLowerCase()
  }
  const result = endSet && setResult(game.sets.length, player[game.server], game.scores, game.server)
  if (endSet) title = won && !local() ? 'Point gagné !' : 'Point gagné par ' + result.who
  if (again) title = 'Let, point à rejouer'
  panel('point', title)

  if (!over) {
    const side = scoreState(game.scores, game.goal)
    const line = add('div', '')
    line.className = 'nextServe'
    if (side) add('strong', matchPointLabel(side, player, wins, game.goal), line)
    line.append(
      serverText() + (again ? ' de nouveau.' : endSet ? ' au début du prochain set.' : ' au prochain échange.'),
    )
  }
  const proceed = () => {
    opening = null
    submit({ type: 'next' })
  }
  let next
  const road = () => {
    menu(false)
    worldMap()
  }
  if (!endSet) {
    if (!over) next = button(again ? 'Rejouer l’échange' : 'Échange suivant', proceed)
    else if (online()) {
      next = button('Revanche', club.rematch)
      next.setAttribute('aria-live', 'polite')
      club.final(next, player[1])
    } else if (career())
      next = won
        ? button(champion ? 'Voir mon palmarès' : 'Étape suivante', road)
        : button('Retenter cette étape', () => playRound(round))
    else next = button('Revanche', () => fresh(game.goal))
  }
  if (over) {
    const actions = add('div', '')
    actions.className = 'finalActions'
    button('Revoir les points', () => pointsPanel(), 'sub', actions)
    if (online()) button('Voir les matchs', () => club.leave(true), 'sub', actions)
    else if (career()) {
      if (!won) button('Mon parcours', road, 'sub', actions)
    } else button('Changer de format', () => formats(true), 'sub', actions)
    button('Menu principal', () => (online() ? club.leave() : menu(false)), 'sub', actions)
  }
  revealPoint(
    modal,
    describePoint(game, player),
    player,
    over ? wins : game.scores,
    again ? undefined : game.server,
    animate === true && !reduced,
    over
      ? {
          ...matchStats(game.history),
          breakdown: setStats(game.history),
          time: timer.display(),
          mode: caption(),
          goal: game.goal,
          sets: game.sets,
        }
      : null,
  )
  if (!endSet) return next.focus({ preventScroll: true })
  schedule(3200, () => {
    closePanel(false)
    message('')
    opening = setBanner(stage, result, cue, proceed, reduced)
    schedule(opening.ms, opening.finish, opening.render)
  })
}
function pointsPanel(chosen) {
  const points = matchPoints(game)
  panel('points', 'Revoir les points')
  content.append(pointList(points, player, chosen, (index) => watchPoint(points, index)))
  button('Retour au bilan', () => showPoint(), 'sub')
  content.querySelectorAll('.points button')[points[chosen]?.rank - 1]?.focus()
}
// See a point of the finished match again, stroke by stroke. The board goes back
// to the score of that moment. The match itself never changes.
function watchPoint(points, index) {
  const point = points[index]
  const board = (top, scores) =>
    setPhase('replay', { top, handIds: [], rivalCount: 0, stock: 0, scores, sets: point.sets })
  closePanel(false)
  const go = (to) => () => {
    opening.finish(true)
    watchPoint(points, to)
  }
  const rail = rallyRail(stage, point, player, {
    list: () => opening.finish(),
    again: go(index),
    next: points[index + 1] && go(index + 1),
  })
  opening = {
    stays: true,
    resize: () => {
      const { d, f } = $('board').getScreenCTM()
      rail.place(trayTop * d + f)
    },
    finish(cancel = false) {
      cancelAnimationFrame(raf)
      waiting = null
      finishReview()
      rail.remove()
      stage.inert = false
      opening = null
      if (cancel) return
      setPhase('point')
      restCourt()
      pointsPanel(index)
    },
  }
  opening.resize()
  message('')
  let i = 0
  const end = (pointSignalled) => {
    stage.inert = true
    board(point.steps.findLast((step) => step.face).face, point.score)
    if (!pointSignalled) cue(local() || point.winner === 0 ? 'win' : 'lose')
    rail.end()
  }
  const next = () => {
    const step = point.steps[i]
    if (!step) return end()
    rail.mark(i++)
    if (step.draws) {
      cue('draw')
      return schedule(pace.draw, next)
    }
    const { face, previous } = step
    const stroke = shot(face, 1 - step.player, previous)
    board(face, point.before)
    if (previous) cue('place', { rate: 1 })
    else court.paint(stroke, 0)
    // The previous flight stays in place while the new card is read.
    schedule(previous ? pace.again : pace.serve, () => {
      if (umpire(face, stroke, previous, point.winner, end)) return
      if (stroke.start) cue('racket', stroke)
      if (stroke.ms && !reduced) return schedule(stroke.ms, next, (t) => court.paint(stroke, t))
      court.paint(stroke, 1)
      schedule(pace.still, next)
    })
  }
  const last = point.steps.at(-1).face?.move
  if (!reduced && (isRuling(last) || last === 'serveOut')) prepareReview(last)
  next()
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
  if (game.lets && !training())
    add('p', 'Let restant dans ce set · ' + player.map((name, i) => name + ' ' + game.lets[i]).join(' · '))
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
    'En solo et en ligne, vous êtes à gauche. En duel local, le joueur 1 est à gauche et le joueur 2 à droite. Sur la carte, suivez les pointillés du pion jusqu’au volant blanc.',
  )
  add(
    'p',
    'Survolez une carte dorée pour voir la cible. Cliquez dessus ou glissez-la sur le terrain. Un coup simple se joue directement par défaut. Vous confirmez les cartes spéciales, les combinaisons et les coups à plusieurs trajectoires possibles.',
  )
  add(
    'p',
    'Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, c’est une faute et votre adversaire marque.',
  )
  add(
    'p',
    'Gagnez deux sets de 5, 8 ou 15 points. Il faut deux points d’avance. Le score maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points. Le vainqueur du set sert en premier après une nouvelle distribution.',
  )
  add(
    'p',
    'Pour jouer un slice gagnant, choisissez Slice puis « Oui, jouer les deux cartes ». Seul un Challenge OUT déjà en main peut le contrer.',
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
    'Avant le match, choisissez la face violette ou orange du jeton. En duel, le joueur 1 choisit. Si la face choisie apparaît, vous servez, sinon votre adversaire sert. Le service est automatique. Ensuite, le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.',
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
    'Touches 1 à 9 puis 0 pour les cartes. Espace pour passer la distribution, piocher ou poursuivre. Échap pour la pause. Pour retrouver le menu, mettez le jeu en pause au moment de choisir une carte.',
  ).className = 'hint'
  const license = add('details', '')
  add('summary', 'Licences', license)
  add('pre', [notices.split('\nreact\n')[0], atkinson, barlow, outfit, credits].join('\n'), license)
  button(inMenu ? 'Retour au menu' : 'Retour au match', () => closePanel())
  button('Voir les 53 cartes', () => gallery(), 'sub')
}
function toggle(text, state, change, parent = content) {
  const field = add('label', text, parent)
  const input = add('input', '', field)
  input.type = 'checkbox'
  input.checked = state
  input.onchange = () => change(input.checked)
  return input
}
function matchSetup(kind) {
  if (kind !== 'solo') return (goal) => fresh(goal, kind)
  const selected = difficultyPicker(content, difficulty)
  return (goal) => fresh(goal, kind, 0, selected())
}
function formats(complete = false) {
  panel('formats', 'Nouvelle partie')
  if (!complete) add('p', 'Choisissez la durée du match. La partie en cours sera remplacée.')
  else $('close').hidden = true
  const start = matchSetup(mode)
  const choices = add('div', '')
  choices.className = 'pages'
  for (const n of matchFormats) button(n + ' points', () => start(n), 'sub', choices)
  button('Annuler', complete ? showPoint : pause, 'sub')
}
function pause() {
  panel('pause', 'Temps mort')
  add(
    'p',
    training()
      ? lessons[lesson].title
      : caption() + ' · Set ' + setNumber(game) + ' · ' + game.goal + ' points',
  )
  if (!training()) content.append(setTable(player, [...game.sets.slice(0, setNumber(game) - 1), game.scores]))
  switches()
  button('Reprendre', () => closePanel())
  const row = add('div', '')
  row.className = 'pages'
  button('Historique', historyPanel, 'sub', row)
  button('Collection', () => gallery(), 'sub', row)
  if (online()) {
    button('Aide', rules, 'sub', row)
    button(
      'Quitter le match',
      () => {
        panel('quit', 'Quitter le match ?')
        add('p', 'La partie se terminera aussi pour ' + player[1] + '.')
        button('Reprendre', () => closePanel())
        button('Confirmer le départ', () => club.leave(), 'sub')
      },
      'sub',
    )
    return
  }
  if (training()) button('Recommencer le défi', () => fresh(5, mode, lesson), 'sub')
  else if (isHuman() && !career()) button('Nouvelle partie', () => formats(), 'sub')
  if (isHuman()) button('Menu principal', () => menu(true), 'sub')
}
function dismiss() {
  if (['point', 'gift', 'handoff', 'brief', 'result'].includes(modal.dataset.view)) return
  if (['formats', 'points'].includes(modal.dataset.view) && game.phase === 'over') {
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
  toggleSound()
}
document.addEventListener('pointerdown', (ev) => {
  if (sound && !ev.target.closest?.('#premiere')) unlock()
})
window.addEventListener('keydown', (e) => {
  if (e.target.closest?.('#duelChat, #chatSwitch, #tour, #premiere')) return
  if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return
  if (online() && club.busy()) {
    e.preventDefault()
    return
  }
  if (sound) unlock()
  if (modal.open) {
    if (modal.dataset.view === 'gallery' && !e.target.matches('select')) {
      if (e.key === 'ArrowRight') gallery(galleryPage + 1)
      if (e.key === 'ArrowLeft') gallery(galleryPage - 1)
    }
    return
  }
  if (inMenu) return
  if (drag.active()) {
    if (e.key === 'Escape') {
      e.preventDefault()
      drag.cancel()
    }
    return
  }
  if (replay && e.key === ' ') {
    e.preventDefault()
    skipReview()
    return
  }
  if (opening) {
    if (e.key === 'Escape' || (e.key === ' ' && !opening.stays)) {
      e.preventDefault()
      cancelAnimationFrame(raf)
      waiting = null
      opening.finish()
    }
    return
  }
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
  if (phase === 'kickoff' && (e.key === ' ' || e.key === 'Enter')) {
    e.preventDefault()
    startMatch()
    return
  }
  if (!isHuman()) return
  if (e.key === ' ') {
    e.preventDefault()
    mainAction()
  }
  if (/^\d$/.test(e.key)) {
    const id = game.hands[seat][(Number(e.key) || 10) - 1]
    if (id) selectCard(id)
  }
})

function audioControl(id, label, description, enabled, update) {
  const group = add('div', '')
  group.className = 'musicSetting'
  const change = (on, level) => {
    update(on, level)
    syncSound()
    savePrefs()
  }
  const checkbox = toggle(label, enabled, (on) => change(on), group)
  checkbox.id = id + 'Enabled'
  const controls = add('div', '', group)
  controls.className = 'musicVolume'
  const slider = add('input', '', controls)
  slider.type = 'range'
  slider.id = id + 'Volume'
  slider.min = 0
  slider.max = 100
  slider.setAttribute('aria-label', description)
  const percent = add('output', '', controls)
  percent.id = id + 'Percent'
  percent.setAttribute('for', slider.id)
  slider.oninput = () => change(slider.valueAsNumber > 0, slider.valueAsNumber)
}
function switches() {
  content.append(
    themePicker(theme, (value) => {
      theme = value
      savePrefs()
    }),
  )
  toggle('Son du jeu', sound, toggleSound)
  audioControl('music', 'Musique d’ambiance', 'Volume de la musique', music, (on, level) => {
    music = on
    if (level) musicVolume = level
  })
  audioControl('ambience', 'Ambiance du gymnase', 'Volume du gymnase', ambience, (on, level) => {
    ambience = on
    if (level) ambienceVolume = level
    stopHallPreview()
    // Hear changes immediately, even from the otherwise quiet main menu.
    if (on) {
      hallPreview = setTimeout(() => {
        stopHallPreview()
        syncHall()
      }, 2800)
    }
  })
  syncSound()
  toggle('Jouer les coups simples en un clic', quick, (value) => {
    quick = value
    savePrefs()
  })
  toggle('Réduire les animations', reduced, (value) => {
    reduced = value
    savePrefs()
  })
}
function syncControl(id, enabled, volume) {
  const checkbox = $(id + 'Enabled')
  if (!checkbox) return
  const slider = $(id + 'Volume')
  checkbox.disabled = slider.disabled = !sound
  checkbox.checked = enabled
  slider.value = enabled ? volume : 0
  $(id + 'Percent').textContent = slider.value + ' %'
}
function syncSound() {
  setMusic(sound && music ? musicVolume : 0)
  if (!sound) stopHallPreview()
  syncHall()
  syncControl('music', music, musicVolume)
  syncControl('ambience', ambience, ambienceVolume)
  for (const id of ['music', 'audio']) {
    $(id).setAttribute('aria-pressed', String(sound))
    $(id).setAttribute('aria-label', sound ? 'Couper le son' : 'Activer le son')
  }
  $('music').firstElementChild.innerHTML = icon(sound ? 'volume' : 'mute')
}
function toggleSound() {
  sound = !sound
  mute(!sound)
  syncSound()
  savePrefs()
  if (sound) {
    unlock()
    cue('click')
  }
}

function showStage() {
  inMenu = false
  suspended = false
  home.classList.remove('welcome')
  home.hidden = true
  stage.inert = false
  stage.removeAttribute('aria-hidden')
  layout()
}
function menu(keep) {
  if (keep) checkpoint()
  cancelAnimationFrame(raf)
  suspended = keep
  inMenu = true
  syncMatch()
  closePanel(false)
  hovered = null
  stage.inert = true
  stage.setAttribute('aria-hidden', 'true')
  home.hidden = false
  const resumable = Boolean(keep || saved)
  $('resumeGame').hidden = !resumable
  $('solo').classList.toggle('primary', !resumable)
  $('resumeGame').classList.toggle('primary', resumable)
  if (!keep && saved) {
    const type =
      saved.mode === 'duo' ? 'Duel local' : saved.mode === 'career' ? circuit[saved.round].title : 'Solo'
    $('resumeGame').querySelector('small').textContent =
      type + ' · Set ' + setNumber(saved.game) + ' · ' + saved.game.scores.join(' – ')
  }
  if (keep) {
    $('resumeGame').querySelector('small').textContent = training()
      ? lessons[lesson].title
      : caption() + ' · Set ' + setNumber(game) + ' · ' + game.scores.join(' – ')
    $('resumeGame').focus({ preventScroll: true })
  } else {
    waiting = null
    table.clear()
  }
}
function resume() {
  if (!suspended && saved) {
    difficulty = saved.difficulty
    round = saved.round
    return startGame(saved.game, saved.mode, 0, null, true, saved.elapsed, saved.color)
  }
  showStage()
  if (local() && phase === 'ready') handoff()
  else if (isHuman()) highlight()
  else resumeClock()
  syncMatch()
}
function soloMenu() {
  panel('solo', 'Jouer en solo')
  const { records, persistent } = tour.read()
  const progress =
    records.length === 0
      ? 'De Pamiers au Mondial'
      : records.length === circuit.length
        ? 'Champion du monde'
        : records.length + ' / ' + circuit.length + ' titres remportés'
  function choice(name, detail, action) {
    const pick = button('', action, 'soloChoice')
    pick.setAttribute('aria-label', name)
    const art = add('span', '', pick)
    art.className = 'soloArt'
    art.setAttribute('aria-hidden', 'true')
    const copy = add('span', '', pick)
    add('strong', name, copy)
    add('small', detail, copy)
    add('i', '', pick).innerHTML = icon('next')
    return art
  }
  const careerArt = choice('Mode carrière', progress, () => worldMap())
  const cup = add('img', '', careerArt)
  cup.src = trophy
  cup.alt = ''
  const computerArt = choice('Jouer contre l’ordinateur', 'Niveau et format au choix', () => startMode('solo'))
  computerArt.innerHTML = `
    <svg viewBox="0 0 96 84" fill="none">
      <path d="M37 69h22l3 9H34Z" fill="#8478ad"/>
      <rect x="25" y="77" width="46" height="4" rx="2" fill="#d2c8f7"/>
      <rect x="2" y="5" width="92" height="65" rx="7" fill="#443659" stroke="#afa8da" stroke-width="2"/>
      <rect x="6" y="9" width="84" height="54" rx="4" fill="#161428"/>
      <path d="M11 13h74v46H11z" fill="#169879"/>
      <path d="M14 16h68v40H14zM14 20h68M14 52h68M36 16v40m24 0V16M14 36h22m24 0h22" stroke="#ebfffa" stroke-width="1.5"/>
      <path d="M48 13v46" stroke="#15372f" stroke-width="3"/>
      <path d="M48 13v46" stroke="white" stroke-dasharray="3 2" stroke-width="2"/>
      <path d="m22 46 37-16" stroke="#ff977f" stroke-width="3" stroke-dasharray="4 3"/>
      <use href="#nacre" transform="translate(66 27) rotate(67) scale(.27)"/>
      <circle cx="48" cy="66" r="1.4" fill="white"/>
    </svg>`
  if (!persistent) add('p', 'Progression conservée dans cet onglet uniquement.').className = 'hint'
}
function worldMap(city = -1) {
  closePanel(false)
  openTour({
    records: tour.read().records,
    back: soloMenu,
    play: playRound,
    reduced,
    city,
    hasSave: Boolean(suspended || saved),
  })
}
function playRound(index, closeMap) {
  if (index > tour.read().records.length || !circuit[index]) return
  fresh(circuit[index].goal, 'career', index, difficulty, closeMap)
}
function startMode(kind) {
  panel('start', kind === 'solo' ? 'Match libre' : 'Duel local')
  if (kind === 'duo')
    add(
      'p',
      'Joueur 1 à gauche, joueur 2 à droite. Passez-vous l’écran entre les tours, les mains seront masquées.',
    )
  const start = matchSetup(kind)
  add('strong', 'Deux sets gagnants').className = 'modeNote'
  for (const [i, n] of matchFormats.entries()) {
    const title = ['Match express', 'Match club', 'Match classique'][i]
    const pick = button('', () => start(n), i === 0 ? 'pickSize confirm' : 'pickSize sub')
    add('b', title, pick)
    add('span', n + ' points', pick)
  }
  if (kind === 'solo')
    add(
      'p',
      'Premier service au tirage au sort. Deux points d’écart pour gagner. Score maximum 10–9, 15–14 ou 21–20 selon le format.',
    ).className = 'hint'
  if (suspended || saved) add('p', 'Un nouveau match remplacera la partie en pause.').className = 'hint'
  if (kind === 'solo') button('Retour', soloMenu, 'sub soloBack')
}
function handoff(service = false, scores = game.scores) {
  seat = game.turn
  setPhase('handoff', { handIds: [], rivalCount: 0, scores })
  message('')
  panel('handoff', player[seat])
  if (stage.dataset.match)
    add('strong', matchPointLabel(stage.dataset.match, player, setWins(game.sets), game.goal)).className =
      'modeNote'
  add('p', 'Passez l’écran au joueur ' + (seat + 1) + '. Votre camp est à ' + (seat ? 'droite.' : 'gauche.'))
  button('Voir ma main', () => {
    closePanel(false)
    if (service) kickoff(() => receive(landed, { scores }))
    else {
      setPhase('ready')
      highlight()
    }
  }).focus({ preventScroll: true })
}
function challengeMenu() {
  panel('training', 'Entraînement')
  add('p', 'Trois situations du jeu papier. Trouvez le bon coup pour réussir chaque défi.')
  lessons.forEach(({ title }, i) => {
    const pick = button('', () => fresh(5, 'training', i), i ? 'pickSize sub' : 'pickSize confirm')
    add('b', title, pick)
    add('span', 'Défi ' + (i + 1), pick)
  })
  if (suspended) add('p', 'Un défi remplacera la partie en pause.').className = 'hint'
}
function lessonBrief() {
  setPhase('brief')
  message('')
  court.show(game.top, game.turn, 0)
  panel('brief', lessons[lesson].title)
  add('div', 'Défi ' + (lesson + 1) + ' sur 3').className = 'modeNote'
  add('p', lessons[lesson].task)
  button('À moi de jouer', () => {
    closePanel(false)
    receive()
  }).focus({ preventScroll: true })
  button('Menu principal', () => menu(false), 'sub')
}
function lessonResult(ok) {
  panel('result', ok ? 'Bien joué !' : 'Encore un essai ?')
  add('div', 'Défi ' + (lesson + 1) + ' sur 3').className = 'modeNote'
  add('p', ok ? lessons[lesson].answer : lessons[lesson].task)
  if (!ok) button('Réessayer', () => fresh(5, mode, lesson))
  else if (lesson < 2) button('Défi suivant', () => fresh(5, mode, lesson + 1))
  else button('Jouer en solo', () => {
    menu(false)
    soloMenu()
  })
  button('Menu principal', () => menu(false), 'sub')
}

function awaitOpponent() {
  closePanel(false)
  setPhase('between')
  message('En attente de ' + player[1] + '…')
}

const club = onlineClub({
  toss(room, choose, leave, done) {
    return firstService({ online: room, reduced, cue, choose, leave }, (_, result) => done(result))
  },
  begin(room, reconnect) {
    startGame(room.game, 'online', 0, room, reconnect, 0, ownColor(room))
  },
  canSync: () =>
    !inMenu && online() && !modal.open && !opening && ['ready', 'opponent', 'between'].includes(phase),
  apply: applyMove,
  wait: awaitOpponent,
  retry() {
    if (phase === 'point' && !modal.open) showPoint()
    else if (!modal.open) {
      drag.cancel()
      highlight()
    }
  },
  exit() {
    if (inMenu) return
    opening?.finish(true)
    opening = null
    finishReview()
    drag.cancel()
    menu(false)
  },
})
$('solo').onclick = soloMenu
$('duo').onclick = () => startMode('duo')
$('training').onclick = challengeMenu
$('collection').onclick = () => gallery(13)
$('help').onclick = rules
$('openWorkshop').onclick = () => {
  panel('workshop', 'Modifier ma copie')
  add('p', '1. Télécharge le projet et décompresse le fichier ZIP sur ton ordinateur.')
  const download = add('a', 'Télécharger le projet')
  download.className = 'download'
  download.href = 'https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip'
  download.target = '_blank'
  download.rel = 'noopener noreferrer'
  add('p', '2. Ouvre le dossier dans ton assistant de programmation. Colle cette consigne, puis explique ton idée.')
  const copy = button('Copier la consigne pour mon IA', async () => {
    try {
      await navigator.clipboard.writeText(workshopPrompt.trim())
      copy.textContent = 'Consigne copiée'
    } catch {
      const field = add('textarea', workshopPrompt.trim())
      field.readOnly = true
      field.setAttribute('aria-label', 'Consigne à copier')
      copy.replaceWith(field)
      field.focus()
      field.select()
    }
  }, 'sub')
  add('p', 'Tes essais restent sur ton ordinateur. Si tu es collaborateur, un envoi sur la branche atelier publie tes changements ici après les tests. Voir ATELIER.md.').className = 'hint'
}
$('music').onclick = toggleSound
$('resumeGame').onclick = resume
$('prefs').onclick = () => {
  panel('settings', 'Réglages')
  switches()
  button(
    'Revoir la cinématique',
    () => {
      closePanel()
      showFilm(null, true)
    },
    'sub',
  )
  button('Terminé', () => closePanel())
}
window.addEventListener('resize', layout)
layout()
menu(false)
syncSound()
club.init()
function openTourLink() {
  const city = townIndex(location.hash)
  if (
    inMenu &&
    (location.hash === '#monde' || city >= 0) &&
    !document.querySelector('#tour,#club[open],#toss[open],#modal[data-view=gift][open]')
  )
    worldMap(city)
}
openTourLink()
window.addEventListener('hashchange', openTourLink)
document.body.classList.toggle('still', reduced)

function welcome() {
  if (!reduced) home.classList.add('welcome')
}
function showFilm(gift, manual = false) {
  home.classList.remove('welcome')
  stopHallPreview()
  // The film already contains its own stereo mix.
  setMusic(0)
  premiere({
    gift,
    audible: sound && music,
    manual,
    onGesture: sound ? unlock : null,
    onPlaying: sound && music ? prepareMusic : null,
    finish() {
      syncSound()
      welcome()
    },
  })
}
function showOpening() {
  if (!inMenu || document.querySelector('dialog[open]')) return
  const dedication = $('keepsake')
  if (dedication) {
    const note = JSON.parse(dedication.textContent)
    const letter = $('letter')
    letter.hidden = false
    letter.querySelector('span').textContent = note.title
    function unwrap(manual) {
      if (note.movie && (!reduced || manual)) return showFilm(note, manual)
      panel('gift', note.title)
      add('p', [note.message, note.signoff].filter(Boolean).join('\n\n'))
      button('Découvrir le jeu', () => {
        closePanel()
        welcome()
        try {
          sessionStorage.setItem('bc-unwrapped', '1')
        } catch {
          /* Local storage disabled. */
        }
      }).focus({ preventScroll: true })
    }
    letter.onclick = () => unwrap(Boolean(note.movie) && !reduced)
    if (!seen(true) && !location.hash) return unwrap(false)
  }
  if (location.hash === '#intro' || (!dedication && !saved && !location.hash && !reduced && !seen(false)))
    return showFilm(null)
  welcome()
}
showOpening()
window.addEventListener('hashchange', () => {
  if (location.hash === '#intro' && inMenu && !document.querySelector('dialog[open]')) showFilm(null)
})
