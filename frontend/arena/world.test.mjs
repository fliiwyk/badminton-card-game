import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3, SphereGeometry } from 'three'
import { stops, direction, closerAngle } from './world/stops'
import { circuit } from './career'
import { pamiers } from './world/pamiers'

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
  const city = pamiers()
  assert.ok(city.children.length <= 10)
  assert.ok(city.children.reduce((sum, m) => sum + m.count, 0) > 500)
  for (const mesh of city.children) assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
})
