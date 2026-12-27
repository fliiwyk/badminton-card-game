import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, computer, formats, legal, newGame, play, plays, step, type Game } from '../src/game/engine'
import { levels, type Difficulty } from '../src/game/opponent'

const difficulties = Object.keys(levels) as Difficulty[]

function onServe(hand = [26, 30, 6, 46, 38, 7, 13], service = 4) {
  const game = newGame(7)
  const rest = Object.values(cards)
    .map(([f]) => f.id)
    .filter((id) => id > 4 && !hand.includes(id))
  game.hands = [hand, rest.splice(0, 7)]
  game.deck = rest
  game.top = cards[service][1]
  game.history = [{ player: 1, move: game.top.move, from: game.top.from, zone: game.top.to }]
  return game
}

test('La décision ne lit ni la main adverse ni l’ordre des pioches ou des services', () => {
  const g = onServe()
  function concealed(ids: number[]) {
    return new Proxy(ids, {
      get(target, key) {
        assert.equal(key, 'length')
        return target.length
      },
    })
  }
  const hidden: Game = {
    ...g,
    hands: [g.hands[0], concealed(g.hands[1])],
    deck: concealed(g.deck),
    services: concealed(g.services),
  }
  for (const level of difficulties) {
    assert.deepEqual(
      computer(hidden, level, () => 0.5),
      computer(g, level, () => 0.5),
    )
  }
})

test('Débutant peut oublier le bonus, Intermédiaire combine et conserve son Joker', () => {
  const g = onServe([5, 46, 51, 14, 15, 12, 22], 2)
  assert.deepEqual(
    computer(g, 'beginner', () => 0.8),
    play(cards[51][0]),
  )
  assert.deepEqual(
    computer(g, 'beginner', () => 0.4),
    play(cards[5][1]),
  )
  assert.deepEqual(
    computer(g, 'beginner', () => 0),
    play(cards[5][1], 46),
  )
  assert.deepEqual(computer(g), play(cards[5][1], 46))
})

test('Débutant renvoie une fois sur deux le coup le plus facile et garde souvent son bonus', () => {
  const g = onServe()
  const answers = (face: (typeof cards)[number][number]) =>
    Object.values(cards).filter(([f]) => !g.hands[0].includes(f.id) && cards[f.id].some((r) => legal(face, r))).length
  const counts = plays(g)
    .filter((f) => f.from)
    .map(answers)
  assert.ok(Math.min(...counts) < Math.max(...counts))
  for (const value of [0, 0.2, 0.49]) {
    const action = computer(g, 'beginner', () => value)
    assert.ok(action.type === 'play')
    assert.equal(answers(cards[action.card][action.face]), Math.max(...counts))
    assert.equal(action.winPoint, value < 0.1 ? 46 : undefined)
  }
  // The other half of the time, any legal shot remains possible.
  const free = plays(g).map((_, i, all) => {
    const values = [0.5, (i + 0.5) / all.length, 0.5]
    return computer(g, 'beginner', () => values.shift()!)
  })
  assert.deepEqual(
    free,
    plays(g).map((face) => play(face)),
  )
})

test('Expert privilégie une attaque et engage le bonus sur un volant de set pour l’un ou l’autre camp', () => {
  const g = onServe()
  assert.deepEqual(computer(g, 'expert'), play(cards[7][1]))
  for (const side of [0, 1] as const) {
    g.scores = [5, 5]
    g.scores[side] = 6
    assert.deepEqual(computer(g, 'expert'), play(cards[26][1], 46))
  }
  g.scores = [6, 6]
  assert.deepEqual(computer(g, 'expert'), play(cards[7][1]))
})

test('Expert tient compte d’un OUT remis sous la pioche et oublie le set précédent', () => {
  const g = onServe()
  const original = computer(g, 'expert')
  g.history.unshift({ player: 1, move: 'point', set: 1, played: [53, 49] })
  assert.deepEqual(computer(g, 'expert'), play(cards[26][1], 46))
  g.sets = [[3, 7]]
  assert.deepEqual(computer(g, 'expert'), original)
})

test('Expert mémorise aussi les cartes d’un échange rejoué après un Let', () => {
  const g = onServe()
  g.history.unshift({ player: 1, move: 'let', set: 1, played: [53, 49] })
  assert.deepEqual(computer(g, 'expert'), play(cards[26][1], 46))
})

test('Tous les niveaux piochent si nécessaire et répondent à un Smash gagnant uniquement avec OUT', () => {
  const g = onServe([53, 46, 47, 48, 14, 15, 11], 2)
  g.hands[1][0] = 49
  g.deck[g.deck.indexOf(49)] = 5
  const smash = step(g, play(cards[53][0]))
  const blocked = onServe([46, 47, 48, 49, 50, 5, 6])
  for (const level of difficulties) {
    assert.deepEqual(computer(blocked, level), { type: 'draw' })
    assert.deepEqual(computer(smash, level), play(cards[49][0]))
  }
  const point = step(smash, computer(smash, 'expert'))
  assert.deepEqual(point.history.at(-1)?.played, [53, 49])
  assert.deepEqual(step(point, { type: 'next' }).history.at(-2)?.played, [53, 49])
})

test('Les trois niveaux terminent des matchs de chaque format sans action illégale', () => {
  for (const goal of formats) {
    for (const a of difficulties) {
      for (const b of difficulties) {
        let g = newGame(goal)
        let count = 0
        while (g.phase !== 'over') {
          const next = step(g, g.phase === 'rally' ? computer(g, g.turn === 0 ? a : b) : { type: 'next' })
          assert.notEqual(next, g)
          assert.ok(++count < 8000)
          g = next
        }
        assert.ok(g.sets.length === 2 || g.sets.length === 3)
      }
    }
  }
})
