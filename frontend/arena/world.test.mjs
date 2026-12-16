import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Vector3, SphereGeometry } from 'three'
import { stops, direction, closerAngle, townIndex, rad } from './world/stops'
import { circuit } from './career'
import { cities, cityRadius } from './world/cities'

test('Le centre de la texture des continents coïncide avec le méridien de Greenwich', () => {
  const geom = new SphereGeometry(1, 32, 16)
  const vertex = new Vector3()
  for (let i = 0; i < geom.attributes.uv.count; i++) {
    const lon = (geom.attributes.uv.getX(i) - 0.5) * 360
    const lat = (geom.attributes.uv.getY(i) - 0.5) * 180
    vertex.fromBufferAttribute(geom.attributes.position, i).applyAxisAngle(new Vector3(0, 1, 0), -Math.PI / 2)
    assert.ok(vertex.distanceTo(new Vector3(...direction(lon, lat))) < 0.00001)
  }
  geom.dispose()
  assert.equal(closerAngle(-161, 167), -193)
  assert.equal(closerAngle(535, -161), 559)
})
test('Chaque étape a une destination et le parcours commence à Pamiers en Ariège', () => {
  assert.equal(stops.length, circuit.length)
  assert.deepEqual(
    stops.map((s) => s.city),
    ['Pamiers', 'Toulouse', 'Paris', 'Kuala Lumpur', 'Tokyo'],
  )
  assert.match(stops[0].area, /Ariège/)
  assert.match(circuit[0].title, /Pamiers/)
  assert.equal(townIndex('#monde'), -1)
  assert.equal(townIndex('#match=1234'), -1)
  assert.equal(townIndex('#kuala-lumpur'), 3)
  assert.equal(new Set(stops.map(({ slug }) => slug)).size, stops.length)
  assert.equal(new Set(stops.map(({ slug }) => cities[slug].build)).size, stops.length)
})

for (const [index, stop] of stops.entries()) {
  test(stop.city + ' possède une miniature complète et cadrée sur un écran carré', () => {
    assert.equal(townIndex('#' + stop.slug), index)
    const { build, yaw, pitch, lift } = cities[stop.slug]
    const town = build()
    assert.ok(town.children.length <= 14, 'Nombre de géométries instanciées')
    assert.ok(town.children.reduce((sum, m) => sum + m.count, 0) > 260)
    const transform = new Matrix4()
    const right = new Vector3(Math.cos(yaw * rad), 0, -Math.sin(yaw * rad))
    const up = new Vector3(
      -Math.sin(pitch * rad) * Math.sin(yaw * rad),
      Math.cos(pitch * rad),
      -Math.sin(pitch * rad) * Math.cos(yaw * rad),
    )
    const v = new Vector3()
    let left = Infinity,
      rightmost = -Infinity,
      top = -Infinity,
      bottom = Infinity
    for (const mesh of town.children) {
      assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
      const pos = mesh.geometry.attributes.position
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, transform)
        for (let j = 0; j < pos.count; j++) {
          v.fromBufferAttribute(pos, j).applyMatrix4(transform)
          const x = v.dot(right),
            y = v.dot(up) - lift
          left = Math.min(left, x)
          rightmost = Math.max(rightmost, x)
          top = Math.max(top, y)
          bottom = Math.min(bottom, y)
        }
      }
    }
    assert.ok(
      left >= -cityRadius && rightmost <= cityRadius && top <= cityRadius && bottom >= -cityRadius,
      JSON.stringify({ left, rightmost, top, bottom }),
    )
  })
}
