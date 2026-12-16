import { test } from 'node:test'
import assert from 'node:assert/strict'
import { careerProgress, circuit } from './career.js'
import { formats } from '../src/game/engine'
import { levels } from '../src/game/opponent'

test('Carrière · une victoire débloque la marche suivante, une défaite conserve les titres', () => {
  const values = new Map()
  const store = () => ({ getItem: (key) => values.get(key), setItem: (k, v) => values.set(k, v) })
  const tour = careerProgress(store)
  tour.finish(0, [1, 2])
  tour.finish(1, [2, 0])
  assert.deepEqual(tour.read().records, [])
  for (const [i, stage] of circuit.entries()) {
    assert.ok(formats.includes(stage.goal) && levels[stage.level])
    tour.finish(i, [2, i % 2])
    tour.finish(i, [2, 0])
    tour.finish(i + 1, [1, 2])
    assert.equal(careerProgress(store).read().records.length, i + 1)
  }
  assert.deepEqual(tour.read().records, [0, 1, 0, 1, 0])
  assert.equal(circuit.at(-1).level, 'expert')
  assert.equal(circuit.at(-1).goal, 21)
})

test('Carrière · un stockage indisponible ne bloque pas la progression dans cet onglet', () => {
  const tour = careerProgress(() => {
    throw Error('Indisponible')
  })
  tour.finish(0, [2, 1])
  assert.deepEqual(tour.read(), { persistent: false, records: [1] })
  const bad = careerProgress(() => ({ getItem: () => '[false,5]' }))
  assert.deepEqual(bad.read().records, [])
})
