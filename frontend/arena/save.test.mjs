import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cards, computer, newGame, step } from '../src/game/engine'
import { readMatch, updateMatch } from './save'
import { matchClock } from './result'

test('Sauvegarde locale · même pioche et mêmes retours après chaque coup et entre deux sets', () => {
  let data
  const storage = () => ({
    setItem: (_, text) => {
      data = text
    },
    getItem: () => data,
    removeItem: () => {
      data = null
    },
  })
  let game = newGame(5)
  const modes = ['career', 'duo', 'solo']
  for (let n = 0; n < 2000; n++) {
    const snapshot = { mode: modes[n % 3], difficulty: 'expert', round: 0, game, elapsed: n * 10 }
    assert.ok(updateMatch(storage, snapshot))
    const restored = readMatch(storage)
    assert.deepEqual(restored, JSON.parse(JSON.stringify(snapshot)))
    if (game.phase === 'over') break
    game = step(restored.game, game.phase === 'rally' ? computer(restored.game) : { type: 'next' })
  }
  assert.equal(game.phase, 'over')
  const { lets, ...old } = newGame(8)
  updateMatch(storage, { mode: 'solo', difficulty: 'expert', game: old, elapsed: 0 })
  assert.deepEqual(readMatch(storage).game, { ...JSON.parse(JSON.stringify(old)), lets })
  updateMatch(storage, null)
  assert.equal(readMatch(storage), null)
  for (const broken of [
    'null',
    '{',
    '{"game":1}',
    JSON.stringify({ mode: 'solo', difficulty: 'beginner', elapsed: 0, game: { ...game, hands: [[], []] } }),
    JSON.stringify({ mode: 'solo', difficulty: 'beginner', elapsed: 0, game: { ...game, goal: 21 } }),
    JSON.stringify({ mode: 'solo', difficulty: 'beginner', elapsed: 0, game: { ...game, sets: [[12, 10]] } }),
    JSON.stringify({ mode: 'solo', difficulty: 'beginner', elapsed: 0, game: { ...game, lets: [2, 0] } }),
  ]) {
    data = broken
    assert.equal(readMatch(storage), null)
  }
  assert.equal(
    readMatch(() => {
      throw Error('disabled')
    }),
    null,
  )
})
test('Une partie arrêtée sur un ancien contre-amorti devenu Spin reprend avec la même main', () => {
  for (const [id, move] of [
    [7, 'spin'],
    [25, 'spin'],
    [32, 'spin'],
    [43, 'spin'],
    [8, 'netDrop'],
  ]) {
    const game = newGame(5)
    const from = [game.deck, ...game.hands].find((cards) => cards.includes(id))
    const swap = game.deck.find((n) => n !== id)
    // Put the card on the pile, as if it had just been played.
    if (from !== game.deck) {
      from[from.indexOf(id)] = swap
      game.deck[game.deck.indexOf(swap)] = id
    }
    game.deck = game.deck.filter((n) => n !== id)
    game.pile = [id]
    const face = cards[id].find((f) => f.move === move)
    const saved = JSON.stringify({
      mode: 'solo',
      difficulty: 'expert',
      elapsed: 0,
      game: { ...game, top: { ...face, move: 'netDrop' } },
    })
    const restored = readMatch(() => ({ getItem: () => saved })).game
    assert.deepEqual(restored.top, face)
    assert.deepEqual(restored.hands, game.hands)
  }
})
test('Le temps de fermeture du navigateur ne s’ajoute pas au chronomètre', () => {
  const clock = matchClock(5000)
  clock.run(true, 1000)
  const resumed = matchClock(clock.elapsed(4000))
  assert.equal(resumed.display(), '00:08')
})
