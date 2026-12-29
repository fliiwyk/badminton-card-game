import { cards } from '../src/game/engine'
import { describePoint } from './point'

// The public log names every stroke. The point that closes a rally also lists
// its cards in the order they were played. Services circulate apart from them.
function cardOf({ move, from, zone }, id) {
  const same = (face) => face.move === move && face.from === from && face.to === zone
  if (cards[id]?.some(same)) return id
  return Object.values(cards).flat().find(same)?.id ?? id
}

function rallySteps(entries) {
  const { played = [] } = entries.at(-1)
  const steps = []
  let next = 0
  let previous
  for (const entry of entries.slice(0, -1)) {
    const { player, move, from, zone: to, winPoint, call } = entry
    if (move === 'draw') {
      const last = steps.at(-1)
      if (last?.draws) last.draws++
      else steps.push({ player, draws: 1 })
      continue
    }
    const id = cardOf(entry, move === 'short_serv' || move === 'long_serv' ? undefined : played[next++])
    if (winPoint !== undefined) next++
    const face = { id, move, from, to, winPoint, call }
    if (move === 'winningSmash') face.smashFrom = previous.to
    steps.push({ player, face, previous })
    previous = face
  }
  return steps
}

// Every point of a match, with the score before and after it. A rally replayed
// after a Let gives no point, so it stays out of the list.
export function matchPoints({ history, sets }) {
  const points = []
  let entries = []
  let score = [0, 0]
  for (const entry of history) {
    entries.push(entry)
    if (entry.move === 'point') {
      if (entry.set !== points.at(-1)?.set) score = [0, 0]
      const before = score
      score = before.map((n, side) => n + Number(side === entry.player))
      points.push({
        set: entry.set,
        rank: score[0] + score[1],
        sets: sets.slice(0, entry.set - 1),
        before,
        score,
        winner: entry.player,
        steps: rallySteps(entries),
        entries,
      })
    }
    if (entry.move === 'point' || entry.move === 'let') entries = []
  }
  return points
}

// Same title and explanation as on the screen of the point.
export function pointSummary({ steps, entries, winner }, names) {
  const top = steps.findLast((step) => step.face).face
  const draws = steps.at(-1).draws ?? 0
  return describePoint({ top, server: winner, history: entries, phase: 'point', draws, deck: [] }, names)
}
export const strokeCount = ({ steps }) =>
  steps.filter(({ face }) => face && (face.from || face.move === 'winningSmash')).length
