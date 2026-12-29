import { cards, formats, letsPerSet, setCap } from '../src/game/engine'
import { levels } from '../src/game/opponent'
import { circuit } from './career'

const key = 'badminton-match-v1'
const pair = (value) => Array.isArray(value) && value.length === 2
const score = (value, cap) => pair(value) && value.every((n) => Number.isInteger(n) && n >= 0 && n <= cap)
export function readMatch(storage) {
  try {
    const saved = JSON.parse(storage().getItem(key))
    if (!saved || !['solo', 'duo', 'career'].includes(saved.mode) || !Object.hasOwn(levels, saved.difficulty))
      return null
    const { game: g, round, elapsed } = saved
    if (!Number.isFinite(elapsed) || elapsed < 0 || !formats.includes(g.goal)) return null
    if (saved.mode === 'career' && (!Number.isInteger(round) || circuit[round]?.goal !== g.goal)) return null
    if (
      !['rally', 'let', 'point', 'set', 'over'].includes(g.phase) ||
      ![0, 1].includes(g.server) ||
      ![0, 1].includes(g.turn)
    )
      return null
    if (
      !pair(g.hands) ||
      !g.hands.every(Array.isArray) ||
      !Array.isArray(g.deck) ||
      !Array.isArray(g.pile) ||
      !Array.isArray(g.services)
    )
      return null
    // Matches saved before the Let rule keep their score and hands.
    g.lets ??= [letsPerSet, letsPerSet]
    if (!score(g.lets, letsPerSet)) return null
    // Four former net drops are now spins. Resume on the renamed stroke.
    if (g.top.move === 'netDrop' && cards[g.top.id]?.some((f) => f.move === 'spin' && f.from === g.top.from))
      g.top.move = 'spin'
    // The third Point gagnant became Challenge. A combination already on the
    // table trades that card for another Point gagnant.
    const former = g.top.winPoint
    if (cards[former]?.[0].move === 'challenge') {
      const trade = (id) => (id === former ? 46 : id === 46 ? former : id)
      g.top.winPoint = 46
      g.hands = g.hands.map((hand) => hand.map(trade))
      g.deck = g.deck.map(trade)
      g.pile = g.pile.map(trade)
      for (const entry of g.history) if (entry.played) entry.played = entry.played.map(trade)
    }
    for (const entry of g.history) if (cards[entry.winPoint]?.[0].move === 'challenge') entry.winPoint = 46
    if (g.top.move === 'challenge' && !['in', 'out'].includes(g.top.call)) return null
    const ids = g.hands.flat().concat(g.deck, g.pile, g.services)
    if (
      ids.length !== 53 ||
      new Set(ids).size !== 53 ||
      !ids.every((id) => Number.isInteger(id) && cards[id])
    )
      return null
    if (
      !cards[g.top.id]?.some((face) => face.move === g.top.move) ||
      !score(g.scores, setCap(g.goal)) ||
      !g.sets.every((set) => score(set, setCap(g.goal))) ||
      !g.history.length ||
      !Array.isArray(g.history)
    )
      return null
    return saved
  } catch {
    return null
  }
}

// One local slot. Training and network matches must never write their hands here.
export function updateMatch(storage, saved) {
  try {
    if (saved) storage().setItem(key, JSON.stringify(saved))
    else storage().removeItem(key)
    return true
  } catch {
    return false
  }
}
