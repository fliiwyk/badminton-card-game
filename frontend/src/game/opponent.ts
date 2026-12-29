import type { Entry, Face } from './engine'

export const levels = {
  beginner: { name: 'Débutant', detail: 'Il renvoie souvent des coups faciles et tente peu de combinaisons.' },
  intermediate: { name: 'Intermédiaire', detail: 'Il combine ses cartes et garde son Joker en réserve.' },
  expert: { name: 'Expert', detail: 'Il mémorise les cartes jouées et anticipe vos retours.' },
}
export type Difficulty = keyof typeof levels

// Keep hidden cards and the order of both decks outside the decision function.
type Turn = {
  moves: Face[]
  hand: number[]
  bonus?: number
  opposingCount: number
  stock: number
  pile: number[]
  history: Entry[]
  set: number
  decisive: boolean
}
type Choice = { face: Face; bonus?: number }

// Each finished rally goes to the bottom in random order. Stop at the first
// partially drawn batch: we cannot know which of its cards are still there.
function unseenCards(turn: Turn, ids: number[]) {
  const seen = new Set([...turn.hand, ...turn.pile])
  let remaining = turn.stock
  for (let i = turn.history.length - 1; i >= 0; i--) {
    const entry = turn.history[i]
    if (entry.move !== 'point' && entry.move !== 'let') continue
    if (entry.set !== turn.set || !entry.played || entry.played.length > remaining) break
    for (const id of entry.played) seen.add(id)
    remaining -= entry.played.length
  }
  return { unseen: new Set(ids.filter((id) => !seen.has(id))), unknownStock: remaining }
}

// Probability of finding no reply in a sample without replacement.
function blocked(total: number, hits: number, sample: number) {
  if (!hits) return 1
  if (sample > total - hits) return 0
  let chance = 1
  for (let i = 0; i < sample; i++) chance *= 1 - hits / (total - i)
  return chance
}

export function createOpponent(cards: Record<number, Face[]>, legal: (top: Face, face: Face) => boolean) {
  const deck = Object.values(cards).filter(([f]) => f.move !== 'short_serv' && f.move !== 'long_serv')
  const ids = deck.map(([f]) => f.id)
  const faces = deck.flat()
  const replies = new Map(faces.map((top) => [top, faces.filter((f) => legal(top, f))]))
  const outs = faces.filter((f) => f.move === 'calledOut')

  // Ordinary shots that leave the most cards to answer, judging by this hand only.
  function easiest(turn: Turn) {
    const regular = turn.moves.filter((f) => f.from)
    const returns = regular.map(
      (face) => new Set(replies.get(face)!.map((f) => f.id).filter((id) => !turn.hand.includes(id))).size,
    )
    const most = Math.max(...returns)
    return regular.filter((_, i) => returns[i] === most)
  }

  function expert(turn: Turn): Choice {
    const { unseen, unknownStock } = unseenCards(turn, ids)
    const hand = new Set(turn.hand)
    const outCount = outs.filter((f) => unseen.has(f.id)).length
    // No emergency draws against a winner. Save a bonus for the next rally
    // when an ordinary shot is almost as good, unless this point ends the set.
    const winner = blocked(unseen.size, outCount, turn.opposingCount)
    const reserve = turn.decisive ? 0 : 0.1
    const combo = outCount ? winner - reserve : 1
    let best = -Infinity
    let choice: Choice = { face: turn.moves[0] }
    for (const face of turn.moves) {
      if (face.move === 'winningSmash') {
        if (winner > best) {
          best = winner
          choice = { face }
        }
        continue
      }
      // One chance in two, whatever the hands. Prefer any better prospect.
      if (face.move === 'challenge') {
        const value = 0.5 - reserve
        if (value > best) {
          best = value
          choice = { face }
        }
        continue
      }
      const returns = replies.get(face)!.filter((f) => unseen.has(f.id))
      const hits = new Set(returns.map((f) => f.id)).size
      const noReturn = blocked(unseen.size, hits, turn.opposingCount + Math.min(3, unknownStock))
      // Look one stroke ahead, removing the physical card just used (both faces).
      // A Challenge only covers half of them, so it does not count as a reply.
      const covered = returns.filter((f) =>
        replies.get(f)!.some((r) => r.id !== face.id && r.move !== 'challenge' && hand.has(r.id)),
      )
      const followUp = covered.length / Math.max(1, returns.length)
      const value =
        noReturn + (1 - noReturn) * (0.18 + 0.48 * followUp) - (face.move === 'joker' ? reserve : 0)
      if (value > best) {
        best = value
        choice = { face }
      }
      if (face.from && turn.bonus !== undefined && combo > best) {
        best = combo
        choice = { face, bonus: turn.bonus }
      }
    }
    return choice
  }

  return (turn: Turn, difficulty: Difficulty, random: () => number): Choice => {
    const pick = (list: Face[]) => list[Math.floor(random() * list.length)]
    if (difficulty === 'beginner') {
      const easy = random() < 0.5 ? easiest(turn) : []
      const face = pick(easy.length ? easy : turn.moves)
      return { face, bonus: face.from && random() < 0.1 ? turn.bonus : undefined }
    }
    const certain = turn.moves.find((f) => f.move === 'calledOut' || f.move === 'serveOut')
    if (certain) return { face: certain }
    if (difficulty === 'expert') return expert(turn)
    const smash = turn.moves.find((f) => f.move === 'winningSmash')
    if (smash) return { face: smash }
    const regular = turn.moves.filter((f) => f.from)
    if (regular.length) return { face: pick(regular), bonus: turn.bonus }
    // The Joker keeps the rally going. Challenge stakes the point on one answer.
    return { face: turn.moves.find((f) => f.move !== 'challenge') ?? turn.moves[0] }
  }
}
