import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { build, cardWidth } from './deal-scene.js'

test('Les mêmes instants de la distribution donnent les mêmes poses dans les deux sens', () => {
  const shot = build()
  function pose(t) {
    shot.at(t)
    shot.scene.updateMatrixWorld(true)
    return [
      shot.camera.position.z,
      ...shot.items.flatMap((card) => [...card.matrixWorld.elements, card.userData.lift]),
    ]
  }
  const times = [...shot.keys, shot.duration]
  const frames = times.map(pose)
  assert.ok(frames.every((frame) => frame.every(Number.isFinite)))
  assert.deepEqual(times.reverse().map(pose), frames.reverse())
})

test('Les cartes atteignent les emplacements du plateau après un changement de format', () => {
  const slots = [
    { kind: 'rival', index: 0, x: 70, y: 85, angle: -3.2, width: 23 },
    { kind: 'hand', index: 0, x: 91, y: 525, angle: 4, width: 84 },
    { kind: 'hand', index: 1, hidden: true, x: 227, y: 687, angle: 0, width: 84 },
    { kind: 'deck', x: 327, y: 344, angle: 5, width: 50 },
    { kind: 'serve', x: 63, y: 344, angle: -3.5, width: 49 },
  ]
  const shot = build(slots)
  shot.at(0.6)
  shot.resize(390, 844, slots)
  shot.at(shot.duration)
  shot.camera.updateMatrixWorld()
  shot.scene.updateMatrixWorld()
  const screen = (card, dx) => {
    const v = new Vector3(dx, 0, 0).applyMatrix4(card.matrixWorld).project(shot.camera)
    return [(v.x + 1) * 195, (1 - v.y) * 422]
  }
  shot.items.forEach((card, i) => {
    const { x, y, width, angle, kind, hidden } = slots[i]
    const [cx, cy] = screen(card, 0)
    assert.ok(Math.hypot(cx - x, cy - y) < 0.001)
    const front = kind === 'serve' || (kind === 'hand' && !hidden)
    const [rx, ry] = screen(card, cardWidth * (front ? -0.5 : 0.5))
    assert.ok(Math.abs(2 * Math.hypot(rx - cx, ry - cy) - width) < 0.001)
    assert.ok(Math.abs((Math.atan2(ry - cy, rx - cx) * 180) / Math.PI - angle) < 0.001)
  })
})
