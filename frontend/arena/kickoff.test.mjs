import { test } from 'node:test'
import assert from 'node:assert/strict'
import { computer, newGame, step } from '../src/game/engine'
import { kickoffSize, opensMatch } from './kickoff.js'
import { dealLesson } from './lessons.js'

test('« Jouer » lance uniquement le tout premier service du match, quel que soit le serveur', () => {
  for (const server of [0, 1]) {
    let match = newGame(5, false, server)
    assert.equal(opensMatch(match, false), true)
    let asked = 0
    for (let i = 0; i < 4000 && match.phase !== 'over'; i++) {
      match = step(match, match.phase === 'rally' ? computer(match) : { type: 'next' })
      if (opensMatch(match, false)) asked++
    }
    assert.equal(match.phase, 'over')
    assert.equal(asked, 0)
  }
})

test('Les défis d’entraînement partent sans bouton', () => {
  for (const lesson of [0, 1, 2]) assert.equal(opensMatch(dealLesson(lesson), true), false)
})

test('Le bouton reste facile à toucher sur un téléphone, sans envahir un grand écran', () => {
  assert.equal(kickoffSize(9), 68)
  assert.equal(kickoffSize(25), 100)
  assert.equal(kickoffSize(80), 132)
})
