import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { build, duration, impact, landing, motion, radius, verdict } from './review-scene.js'

test('Le bouchon touche le sol hors ligne avant la marque et le verdict', () => {
  const { scene, at } = build()
  const { mark, hit } = scene.getObjectByName('Tapis').material.uniforms
  assert.ok(verdict > impact && verdict + 0.8 < duration)
  for (const kind of ['lift', 'slice', 'smash', 'netDrop']) {
    const centre = motion(impact, kind)
    assert.equal(centre.y, radius)
    assert.ok(centre.x - radius > 0)
    assert.ok(hit.value.x === centre.x && hit.value.y === centre.z)
    assert.equal(centre.x, landing)
    for (let i = 0; i < duration * 120; i++) {
      const t = i / 120
      at(t, kind)
      const pos = scene.getObjectByName('Volant').position
      if (t < impact) assert.ok(pos.y > radius)
      else assert.ok(pos.y >= radius)
      if (t <= impact) assert.equal(mark.value, 0)
      if (t >= verdict) assert.equal(mark.value, 1)
      assert.deepEqual(hit.value.toArray(), [landing, 0])
    }
  }
})

test('Un accès en sens inverse restitue la même caméra, les plumes et les ombres', () => {
  const { scene, camera, at, keys } = build()
  const mat = scene.getObjectByName('Tapis').material
  const pose = (t) => {
    at(t, 'slice')
    camera.updateMatrixWorld()
    scene.updateMatrixWorld()
    const result = [
      ...camera.matrixWorld.elements,
      camera.focus,
      mat.uniforms.mark.value,
      ...mat.uniforms.skirt.value.toArray(),
    ]
    scene.traverse((o) => result.push(...o.matrixWorld.elements))
    assert.ok(result.every(Number.isFinite))
    return result
  }
  const frames = keys.map(pose)
  for (let i = keys.length - 1; i >= 0; i--) assert.deepEqual(pose(keys[i]), frames[i])
})

test('Le contact et la première empreinte sont dans le champ sur PC et téléphone', () => {
  const { scene, camera, at } = build()
  const bird = scene.getObjectByName('Volant')
  const target = new Vector3(landing, 0, 0)
  for (const aspect of [390 / 844, 1, 16 / 10, 16 / 9, 21 / 9]) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    for (const t of [impact, impact + 0.1, verdict, 2.4, duration]) {
      at(t, 'smash')
      camera.updateMatrixWorld()
      const mark = target.clone().project(camera)
      assert.ok(Math.abs(mark.x) < 0.38 && Math.abs(mark.y) < 0.64 && Math.abs(mark.z) < 1)
      if (t === impact) {
        const cork = bird.position.clone().project(camera)
        assert.ok(Math.abs(cork.x) < 0.34 && Math.abs(cork.y) < 0.58)
      }
    }
  }
})
