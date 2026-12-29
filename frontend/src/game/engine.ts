import { allCards } from '../../../backend/src/data/datas'
import { isReply, type Shot } from '../../../backend/src/data/replies'
import { shotName } from './labels'
import { createOpponent, type Difficulty } from './opponent'

export type Side = 0 | 1
export type Score = [number, number]
export const formats = [5, 8, 15] as const
// A set ends at 10–9, 15–14 or 21–20 at the latest, depending on its format.
const caps: Record<number, number> = { 5: 10, 8: 15, 15: 21 }
export const setCap = (goal: number) => caps[goal] ?? 21
// Rallies each player may have replayed in a set when no draw gives a return.
export const letsPerSet = 1
export type Special = 'winPoint' | 'calledOut' | 'challenge' | 'joker' | 'serveOut' | 'winningSmash'
// The umpire's answer to a Challenge. OUT rewards the challenger, IN the hitter.
export type Call = 'in' | 'out'
export type Move = Shot | Special
export const zones = {
  shortLeft: 'Filet gauche',
  shortRight: 'Filet droit',
  midLeft: 'Mi-court gauche',
  midRight: 'Mi-court droit',
  longLeft: 'Fond gauche',
  longRight: 'Fond droit',
} as const
export type Zone = keyof typeof zones
export type Face = { id: number; move: Move; from?: Zone; to?: Zone }
// A winner is one shot with an optional second physical card, never two turns.
type PlayedFace = Face & { winPoint?: number; smashFrom?: Zone; call?: Call }
export type Action =
  | { type: 'play'; card: number; face: number; winPoint?: number }
  | { type: 'draw' | 'next' }
export type Entry = {
  player: Side
  move: Move | 'draw' | 'point' | 'let'
  from?: Zone
  zone?: Zone
  score?: string
  set?: number
  played?: number[]
  winPoint?: number
  call?: Call
}
export interface Game {
  hands: [number[], number[]]
  deck: number[]
  services: number[]
  pile: number[]
  scores: Score
  sets: Score[]
  goal: number
  turn: Side
  top: PlayedFace
  draws: number
  // Remaining Lets for each player in the current set.
  lets: Score
  server: Side
  phase: 'rally' | 'let' | 'point' | 'set' | 'over'
  pointReason: string
  history: Entry[]
}

export const cards: Record<number, Face[]> = {}
for (const c of allCards) {
  const id = c.id
  if ('first_shot' in c) {
    cards[id] = [
      { id, move: c.first_shot as Shot, from: c.first_position as Zone, to: c.first_target as Zone },
      { id, move: c.second_shot as Shot, from: c.second_position as Zone, to: c.second_target as Zone },
    ]
  } else {
    cards[id] = [{ id, move: c.description as Special }]
  }
}
function shuffle<T>(input: T[]): T[] {
  const copy = [...input]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const other = (side: Side): Side => (side === 0 ? 1 : 0)
const isService = (face: Face) => face.move === 'short_serv' || face.move === 'long_serv'
export const canChallenge = (face: PlayedFace) => face.winPoint !== undefined || face.move === 'winningSmash'
// Both cards stop the rally and send the previous shot to the video umpire.
export const isRuling = (move: Entry['move']) => move === 'calledOut' || move === 'challenge'
export function legal(top: PlayedFace, face: Face) {
  if (isService(face) || face.move === 'winPoint') return false
  if (canChallenge(top)) return face.move === 'calledOut'
  if (top.move === 'joker') return !!face.from?.startsWith('mid')
  if (!top.to) return false
  switch (face.move) {
    case 'serveOut':
      return isService(top)
    case 'calledOut':
      return false
    case 'challenge':
      return !isService(top)
    case 'joker':
      return true
    case 'winningSmash':
      return ['clear', 'lob', 'lift', 'defense', 'long_serv'].includes(top.move)
    default:
      return face.from === top.to && isReply(top.move, face.move)
  }
}
export function options(g: Game, id: number) {
  return cards[id].filter((f) => legal(g.top, f))
}
export function plays(g: Game) {
  return g.hands[g.turn].flatMap((id) => options(g, id))
}
export function winPointInHand(g: Game) {
  return g.hands[g.turn].find((id) => cards[id][0].move === 'winPoint')
}
export function winningOptions(g: Game) {
  if (g.phase !== 'rally' || winPointInHand(g) === undefined) return []
  return plays(g).filter((face) => face.from !== undefined)
}

function startRally(g: Game) {
  const service = g.services.shift()!
  g.services.push(service)
  g.top = cards[service][g.scores[g.server] % 2 === 0 ? 1 : 0]
  g.turn = other(g.server)
  g.draws = 0
  g.phase = 'rally'
  g.pointReason = ''
  g.history.push({ player: g.server, move: g.top.move, from: g.top.from, zone: g.top.to })
  checkBlocked(g)
}

export function newGame(goal = 15, intro = false, server: Side = 1): Game {
  // The guided first hand lets the player try Slice + Point gagnant.
  const opening = intro ? [9, 15, 12, 16, 5, 46, 51] : []
  const ids = allCards.filter((c) => c.type !== 'serve').map((c) => c.id)
  const deck = shuffle(ids.filter((id) => !opening.includes(id)))
  const hands: Game['hands'] = [intro ? opening : deck.splice(0, 7), deck.splice(0, 7)]
  const g: Game = {
    hands,
    deck,
    services: intro ? [2, ...shuffle([1, 3, 4])] : shuffle([1, 2, 3, 4]),
    pile: [],
    scores: [0, 0],
    sets: [],
    goal,
    turn: 0,
    top: cards[2][1],
    draws: 0,
    lets: [letsPerSet, letsPerSet],
    server,
    phase: 'rally',
    pointReason: '',
    history: [],
  }
  startRally(g)
  return g
}

export function drawsLeft(g: Game) {
  return Math.max(0, Math.min(3 - g.draws, g.deck.length))
}

export function setWins(sets: Score[]): Score {
  const wins: Score = [0, 0]
  for (const [a, b] of sets) wins[a > b ? 0 : 1]++
  return wins
}

export function setNumber(g: Game) {
  return g.sets.length + (g.phase === 'over' || g.phase === 'set' ? 0 : 1)
}

// Each set needs a two-point lead until its format’s cap decides.
export function hasWon(score: number, opponent: number, goal: number) {
  return score >= goal && (score - opponent >= 2 || score >= setCap(goal))
}

function point(g: Game, winner: Side, reason: string) {
  g.scores[winner]++
  g.server = winner
  g.pointReason = reason
  g.history.push({
    player: winner,
    move: 'point',
    score: g.scores.join(' – '),
    set: g.sets.length + 1,
    played: g.pile,
  })
  g.phase = 'point'
  if (hasWon(g.scores[winner], g.scores[other(winner)], g.goal)) {
    g.sets = [...g.sets, g.scores]
    g.phase = setWins(g.sets)[winner] === 2 ? 'over' : 'set'
  }
}
// The blocked player spends a Let. The score and the server stay the same.
function replayRally(g: Game, reason: string) {
  g.lets[g.turn]--
  g.pointReason = reason + ' · Let'
  g.history.push({
    player: g.turn,
    move: 'let',
    score: g.scores.join(' – '),
    set: g.sets.length + 1,
    played: g.pile,
  })
  g.phase = 'let'
}
function checkBlocked(g: Game) {
  if (plays(g).length) return
  if (canChallenge(g.top)) {
    point(g, other(g.turn), shotName(g.top.move, g.top.from, g.top.winPoint) + ' · Aucun Challenge OUT')
  } else if (drawsLeft(g) === 0) {
    const reason = g.draws === 3 ? 'Trois pioches sans réponse' : 'Pioche épuisée'
    if (g.lets[g.turn] > 0) replayRally(g, reason)
    else point(g, other(g.turn), reason)
  }
}

function refill(hand: number[], deck: number[]) {
  while (hand.length < 7 && deck.length) hand.push(deck.shift()!)
}

// The reducer returns the same object on an invalid command. No card in the
// shared catalogue ever holds turn-specific state.
export function step(game: Game, action: Action, random = Math.random): Game {
  if (action.type === 'next' && game.phase === 'set') {
    const next = newGame(game.goal, false, game.server)
    return { ...next, sets: game.sets, history: [...game.history, ...next.history] }
  }
  const g: Game = {
    ...game,
    scores: [...game.scores],
    hands: [[...game.hands[0]], [...game.hands[1]]],
    deck: [...game.deck],
    services: [...game.services],
    pile: [...game.pile],
    history: [...game.history],
    // A match started before this rule gets its Lets when it resumes.
    lets: [...(game.lets ?? [letsPerSet, letsPerSet])],
  }
  if (action.type === 'next') {
    if (g.phase !== 'point' && g.phase !== 'let') return game
    // Recycle only when a rally has ended, with played cards at the back.
    g.deck.push(...shuffle(g.pile))
    g.pile = []
    for (const hand of g.hands) refill(hand, g.deck)
    startRally(g)
    return g
  }
  if (g.phase !== 'rally') return game
  const p = g.turn,
    hand = g.hands[p]
  if (action.type === 'draw') {
    if (plays(g).length || !drawsLeft(g)) return game
    hand.push(g.deck.shift()!)
    g.draws++
    g.history.push({ player: p, move: 'draw' })
    checkBlocked(g)
  } else if (action.type === 'play') {
    const i = hand.indexOf(action.card)
    const face = cards[action.card]?.[action.face]
    if (i === -1 || !face || !legal(g.top, face)) return game
    const bonus = action.winPoint
    if (bonus !== undefined && (!hand.includes(bonus) || cards[bonus]?.[0].move !== 'winPoint' || !face.from))
      return game
    hand.splice(i, 1)
    g.pile.push(face.id)
    if (bonus !== undefined) {
      hand.splice(hand.indexOf(bonus), 1)
      g.pile.push(bonus)
    }
    // Drawn here only, so that both online players receive the same answer.
    const call = face.move !== 'challenge' ? undefined : random() < 0.5 ? 'out' : 'in'
    g.top =
      face.move === 'winningSmash'
        ? { ...face, smashFrom: game.top.to }
        : call
          ? { ...face, call }
          : bonus === undefined
            ? face
            : { ...face, winPoint: bonus }
    g.history.push({
      player: p,
      move: face.move,
      from: face.from,
      zone: face.to,
      winPoint: bonus,
      ...(call && { call }),
    })
    refill(hand, g.deck)
    g.turn = other(p)
    g.draws = 0
    switch (face.move) {
      case 'serveOut':
        point(g, p, 'Faute de service')
        break
      case 'calledOut':
        point(
          g,
          p,
          'Challenge OUT sur ' + shotName(game.top.move, game.top.from, game.top.winPoint).toLowerCase(),
        )
        break
      case 'challenge':
        point(
          g,
          call === 'out' ? p : other(p),
          'Challenge sur ' + shotName(game.top.move).toLowerCase() + ' · ' + call!.toUpperCase(),
        )
        break
      default:
        checkBlocked(g)
    }
  }
  return g
}

export function play(face: Face, winPoint?: number): Action {
  return { type: 'play', card: face.id, face: cards[face.id].indexOf(face), winPoint }
}

const choose = createOpponent(cards, legal)

export function computer(game: Game, difficulty: Difficulty = 'intermediate', random = Math.random): Action {
  const moves = plays(game)
  if (!moves.length) return { type: 'draw' }
  const self = game.turn,
    rival = other(self)
  const [a, b] = [game.scores[self], game.scores[rival]]
  const { face, bonus } = choose(
    {
      moves,
      hand: game.hands[self],
      bonus: winPointInHand(game),
      opposingCount: game.hands[rival].length,
      stock: game.deck.length,
      pile: game.pile,
      history: game.history,
      set: setNumber(game),
      decisive: hasWon(a + 1, b, game.goal) || hasWon(b + 1, a, game.goal),
    },
    difficulty,
    random,
  )
  return play(face, bonus)
}
