import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Vector3 } from 'three'
import { build, cardWidth, printWidth, projectSheet } from './deal-scene.js'

for (const betweenSets of [false, true]) {
  const mode = betweenSets ? 'Entre les sets' : 'Ouverture'
  test(mode + ' · la projection CSS suit les quatre coins de chaque carte dans la caméra Three.js', () => {
    const shot = build(undefined, 1600, 1000, betweenSets)
    const focal = 500 * shot.camera.projectionMatrix.elements[5]
    const matrix = new Matrix4()
    for (const t of [...shot.keys, shot.duration]) {
      shot.at(t)
      shot.camera.updateMatrixWorld()
      shot.scene.updateMatrixWorld()
      for (const card of shot.items) {
        projectSheet(matrix, card, shot.camera, focal)
        for (const x of [-180, 180]) {
          for (const y of [-260, 260]) {
            const css = new Vector3(x, y, 0).applyMatrix4(matrix)
            const point = new Vector3(x, -y, 0)
              .multiplyScalar(cardWidth / printWidth)
              .applyMatrix4(card.matrixWorld)
              .project(shot.camera)
            assert.ok(Math.hypot(css.x - 800 * point.x, css.y + 500 * point.y) < 0.001)
          }
        }
      }
    }
  })
  test(mode + ' · les mêmes instants donnent les mêmes poses dans les deux sens', () => {
    const shot = build(undefined, 1600, 1000, betweenSets)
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

  test(mode + ' · les cartes atteignent leurs emplacements après un changement de format', () => {
    const slots = [
      { kind: 'rival', index: 0, x: 70, y: 85, angle: -3.2, width: 23 },
      { kind: 'hand', index: 0, x: 91, y: 525, angle: 4, width: 84 },
      { kind: 'hand', index: 1, hidden: true, x: 227, y: 687, angle: 0, width: 84 },
      { kind: 'deck', x: 327, y: 344, angle: 5, width: 50 },
      { kind: 'serve', x: 63, y: 344, angle: -3.5, width: 49 },
    ]
    const shot = build(slots, 1600, 1000, betweenSets)
    shot.at(0.6)
    shot.resize(390, 844, slots, 210)
    if (betweenSets) {
      shot.at(0.46)
      shot.camera.updateMatrixWorld()
      for (const card of shot.items) {
        const centre = card.position.clone().project(shot.camera)
        assert.ok(Math.abs((1 - centre.y) * 422 - 210) < 0.001)
      }
    }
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
}

test('Entre deux sets, les cartes se regroupent puis seules les cartes publiques se retournent', () => {
  const shot = build(undefined, 1600, 1000, true)
  assert.ok(shot.duration < build().duration)
  shot.at(0.45)
  assert.ok(shot.items.every((card) => Math.hypot(card.position.x, card.position.y) < 0.004))
  shot.at(0.62)
  assert.equal(shot.items.filter((card) => card.position.x < -0.035).length, 8)
  assert.equal(shot.items.filter((card) => card.position.x > 0.035).length, 8)
  shot.at(0.74)
  assert.ok(Math.abs(shot.items[0].position.x) < Math.abs(shot.items[15].position.x))
  shot.at(0.86)
  assert.ok(shot.items.every((card) => Math.hypot(card.position.x, card.position.y) < 0.004))
  for (let i = 0; i <= 100; i++) {
    shot.at((shot.duration * i) / 100)
    for (const card of shot.items.filter((c) => c.name.startsWith('rival'))) {
      assert.ok(new Vector3(0, 0, 1).applyQuaternion(card.quaternion).z > 0)
    }
  }
})
