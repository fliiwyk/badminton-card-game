import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards, newGame, play, step } from '../src/game/engine'
import { dealLesson } from './lessons.js'
import { describePoint } from './point.js'

const solo = ['Vous', 'Ordinateur']

test('Le récapitulatif garde les deux cartes du coup gagnant et le bon tracé', () => {
  const match = step(dealLesson(1), play(cards[5][1], 46))
  const before = structuredClone(match)
  const summary = describePoint(match, solo)
  assert.deepEqual(summary.ids, [5, 46])
  assert.equal(summary.title, 'Slice + Point gagnant')
  assert.match(summary.detail, /L’ordinateur n’avait pas/)
  assert.deepEqual(match, before)
})

test('Un OUT met en avant la carte de contestation et nomme le coup contré', () => {
  const match = step(dealLesson(2), play(cards[49][0]))
  const summary = describePoint(match, solo)
  assert.deepEqual(summary.ids, [49])
  assert.equal(summary.title, 'Challenge OUT')
  assert.match(summary.detail, /Lift gagnant/)
})

test('Un Let nomme le joueur bloqué, même s’il servait, et précise que personne ne marque', () => {
  let match = newGame(5, true)
  match.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  match.deck = [17, 18, 20, 22]
  for (let i = 0; i < 3; i++) match = step(match, { type: 'draw' })
  assert.equal(match.phase, 'let')
  const summary = describePoint(match, solo)
  assert.deepEqual(summary.ids, [2])
  assert.equal(summary.title, 'Service long')
  assert.match(summary.detail, /Vous n’avez trouvé aucun retour.*Votre Let.*personne ne marque/)
  const served = describePoint({ ...match, server: 0 }, solo)
  assert.equal(served.detail, summary.detail)
  const rival = describePoint({ ...match, turn: 1 }, solo)
  assert.match(rival.detail, /L’ordinateur n’a trouvé.*Son Let/)
})

test('La troisième pioche perdante laisse le service décisif visible', () => {
  let match = newGame(5, true)
  match.lets = [0, 0]
  match.hands[0] = [7, 8, 10, 11, 12, 14, 15]
  match.deck = [17, 18, 20, 22]
  for (let i = 0; i < 3; i++) match = step(match, { type: 'draw' })
  const summary = describePoint(match, solo)
  assert.equal(match.server, 1)
  assert.deepEqual(summary.ids, [2])
  assert.equal(summary.title, 'Service long')
  assert.match(summary.detail, /Vous n’avez trouvé aucun retour/)
})

test('Le Smash gagnant reste identifiable au volant de match en duel local', () => {
  const game = newGame(8, true)
  game.hands[0] = [53, 7, 8, 10, 11, 12, 14]
  game.hands[1] = [5, 6, 9, 13, 15, 16, 17]
  game.sets = [[8, 2]]
  game.scores = [7, 6]
  const match = step(game, play(cards[53][0]))
  assert.equal(match.phase, 'over')
  const summary = describePoint(match, ['Joueur 1', 'Joueur 2'])
  assert.deepEqual(summary.ids, [53])
  assert.equal(summary.title, 'Smash gagnant')
  assert.match(summary.detail, /Service long/)
})
