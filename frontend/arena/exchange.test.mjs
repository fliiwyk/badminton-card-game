import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, newGame, options, play, plays, step } from '../src/game/engine'
import { directShot, isThirdDraw, lastDrawFrame, lastDrawMs, reviewChoices } from './exchange.js'

test('Avec Point gagnant, le même slice est joué seul ou avec la carte bonus', () => {
  const game = newGame(7, true)
  const { faces, bonus } = reviewChoices(game, 5)
  assert.deepEqual(faces, [cards[5][1]])
  assert.equal(bonus, 46)
  const alone = step(game, play(faces[0]))
  const together = step(game, play(faces[0], bonus))
  assert.equal(alone.top.move, 'slice')
  assert.deepEqual(together.top, { ...alone.top, winPoint: 46 })
  assert.ok(alone.hands[0].includes(46))
  assert.ok(!together.hands[0].includes(46))
  const first = reviewChoices(game, 46)
  assert.ok(first.isBonus && first.faces.includes(faces[0]))
  assert.equal(first.bonus, undefined)
  assert.equal(reviewChoices(game, 51).bonus, undefined)
})

test('Seul le Joker ouvre deux trajectoires sur la même carte technique', () => {
  const game = newGame(7, true)
  const doubles = []
  for (const top of Object.values(cards).flat()) {
    game.top = top
    for (const [first] of Object.values(cards)) {
      if (!first.from) continue
      const { faces, bonus } = reviewChoices(game, first.id)
      assert.equal(bonus, faces.length ? 46 : undefined)
      if (faces.length < 2) continue
      assert.equal(top.move, 'joker')
      assert.deepEqual(faces.map((face) => face.from).sort(), ['midLeft', 'midRight'])
      doubles.push(first.id)
    }
  }
  assert.deepEqual(doubles, [11, 14, 18, 30, 34, 36, 42])
})

test('Le jeu rapide accepte uniquement le retour technique unique sans combinaison', () => {
  const g = newGame(5, true)
  assert.equal(directShot(g, 5, true), undefined) // Slice + Point gagnant
  assert.equal(directShot(g, 46, true), undefined)
  g.hands[0] = [5, 6, 11, 51, 52, 53]
  assert.equal(directShot(g, 5, false), undefined)
  assert.equal(directShot(g, 5, true), cards[5][1])
  assert.equal(directShot(g, 6, true), cards[6][1])
  assert.equal(directShot(g, 11, true), undefined)
  for (const id of [51, 52, 53]) {
    assert.equal(options(g, id).length, 1)
    assert.equal(directShot(g, id, true), undefined)
  }
  g.top = cards[51][0]
  assert.equal(options(g, 11).length, 2)
  assert.equal(directShot(g, 11, true), undefined)
  g.top = { ...cards[5][1], winPoint: 46 }
  g.hands[0].push(49)
  assert.equal(options(g, 49).length, 1)
  assert.equal(directShot(g, 49, true), undefined)
})

test('Seule la troisième pioche ralentit, quel que soit le résultat du tirage', () => {
  for (const [last, lets, phase] of [
    [37, 1, 'rally'],
    [11, 1, 'let'],
    [11, 0, 'point'],
  ]) {
    let g = newGame(5, true)
    g.hands[0] = [43, 17, 35, 23, 31, 42, 39]
    g.deck = [7, 25, last]
    g.lets = [lets, lets]
    const draw = { type: 'draw' }
    for (let i = 0; i < 3; i++) {
      assert.equal(plays(g).length, 0)
      assert.equal(isThirdDraw(g, draw), i === 2)
      assert.equal(isThirdDraw(g, { type: 'play' }), false)
      g = step(g, draw)
    }
    assert.equal(g.phase, phase)
  }
})

test('La dernière carte part du paquet, attend face cachée, puis rejoint la bonne main', () => {
  const start = { x: 1500, y: 380, angle: 6, scale: 0.4 }
  const end = { x: 1300, y: 780, angle: 2, scale: 0.38 }
  const center = { x: 800, y: 380 }
  const frame = (t, hidden = false) => lastDrawFrame(start, end, center, t, hidden)
  assert.deepEqual(frame(0).pose, start)
  const at = (ms) => frame(ms / lastDrawMs)
  assert.equal(at(420).pose.x, center.x)
  assert.equal(at(600).flip, 0)
  assert.ok(at(900).flip > 0 && at(900).flip < 0.5)
  assert.equal(at(1050).flip, 0.5)
  assert.ok(at(1200).flip > 0.5 && at(1200).flip < 1)
  assert.equal(at(1500).flip, 1)
  assert.equal(at(1820).pose.x, center.x)
  assert.ok(at(1950).pose.x > center.x)
  assert.deepEqual(frame(1).pose, end)
  for (let i = 0; i <= 100; i++) assert.equal(frame(i / 100, true).flip, 0)
})
