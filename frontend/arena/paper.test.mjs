import assert from 'node:assert/strict'
import { test } from 'node:test'
import { contact, placement, projector } from './paper.js'

const hand = { x: 1180, y: 821, scale: 0.39, angle: 3 }
const pile = { x: 104, y: 375, scale: 0.42, angle: -3.5 }
const centre = { x: 800, y: 497, scale: 1, angle: 0, pitch: 0 }
const values = (transform) => transform.slice(7, -1).split(',').map(Number)
const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-8, `${x} ≠ ${y}`)

test('La pose prolonge exactement le glisser et se stabilise au même endroit dans les deux camps', () => {
  const dropped = { ...hand, pitch: -9, yaw: 10 }
  assert.deepEqual(placement(dropped, pile, 0, false, true), { pose: dropped, lift: 1, flip: 1 })
  for (const opponent of [true, false]) {
    const at = (t) => placement(hand, pile, t, opponent, false)
    assert.equal(at(0).flip, opponent ? 0 : 1)
    assert.ok(at(contact / 2).lift > 0.95)
    assert.equal(at(contact).flip, 1)
    assert.equal(at(contact).lift, 0)
    assert.ok(at(contact).pose.pitch > 0)
    for (const [key, value] of Object.entries({ ...pile, pitch: 0, yaw: 0 })) close(at(1).pose[key], value)
  }
})

test('Vue de profil, la tranche garde son épaisseur et les deux imprimés se lisent à l’endroit', () => {
  const project = projector()
  const at = (flip) => project(centre, 0, flip, 1, 500)
  assert.equal(at(0).faceUp, false)
  assert.equal(at(1).faceUp, true)
  for (const flip of [0, 1]) {
    const [a, b, c, d] = values(at(flip).transform)
    close(a, 1)
    close(b, 0)
    close(c, 0)
    close(d, 1)
    close(at(flip).reflection, 0)
  }
  const edge = at(0.5)
  close(values(edge.transform)[0], 0)
  assert.ok(Math.abs(values(edge.longEdge)[0]) * 6 >= 6)
})

test('Le brillant et les ombres suivent la pose après une pause ou un redimensionnement', () => {
  const project = projector()
  const at = (t, unit) => {
    const { pose, lift, flip } = placement(hand, pile, t, true, false)
    return project(pose, lift, flip, unit, 500)
  }
  const frames = Array.from({ length: 121 }, (_, i) => at(i / 120, 1))
  assert.equal(frames.filter((f, i) => i && f.faceUp !== frames[i - 1].faceUp).length, 1)
  assert.ok(frames.some((f) => f.reflection > 0.25))
  for (let i = frames.length - 1; i >= 0; i--) {
    const smaller = at(i / 120, 0.5)
    for (const key of ['transform', 'longEdge', 'shortEdge', 'shadow']) {
      const expected = values(frames[i][key])
      values(smaller[key]).forEach((value, j) => close(value * 2, expected[j]))
    }
    assert.deepEqual(at(i / 120, 1), frames[i])
  }
})
