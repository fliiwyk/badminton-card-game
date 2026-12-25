import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, play, plays, step } from '../src/game/engine'
import { dealLesson, lessons, solves } from './lessons.js'

const ids = Array.from({ length: 53 }, (_, i) => i + 1)
function checkPack(g) {
  assert.deepEqual(
    [...g.services, ...g.deck, ...g.hands.flat(), ...g.pile].sort((a, b) => a - b),
    ids,
  )
}
for (const [i, challenge] of lessons.entries()) {
  test('Entraînement · ' + challenge.title, () => {
    const game = dealLesson(i)
    assert.equal(game.turn, 0)
    assert.equal(game.phase, 'rally')
    checkPack(game)
    const action = [play(cards[16][1]), play(cards[5][1], 46), play(cards[49][0])][i]
    const after = step(game, action)
    assert.notEqual(after, game)
    assert.equal(solves(i, after.top), true)
    checkPack(after)
    if (i > 0) {
      assert.deepEqual(after.scores, [1, 0])
      assert.equal(after.phase, 'point')
    }
    if (i === 2) {
      // The setup shot refills the hand. It can draw the second Challenge OUT.
      const expected = game.hands[0].includes(50) ? [49, 50] : [49]
      assert.deepEqual(plays(game).map((f) => f.id).sort((a, b) => a - b), expected)
    }
  })
}
test('Le défi du slice exige les deux cartes et refuse un autre coup gagnant', () => {
  const game = dealLesson(1)
  for (const action of [play(cards[5][1]), play(cards[9][1], 46)]) {
    assert.equal(solves(1, step(game, action).top), false)
  }
})
