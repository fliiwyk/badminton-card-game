import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { beatDuration, fillHeartbeat } from './heartbeat.js'
import { beats, build, duration, impact, landing, motion, radius, revealTime, verdict } from './review-scene.js'

test('La marque apparaît exactement au contact du bouchon, avant le verdict', () => {
  const { scene, at } = build()
  const { mark, hit } = scene.getObjectByName('Tapis').material.uniforms
  assert.ok(verdict > impact && verdict + 0.8 < duration)
  for (const kind of ['lift', 'slice', 'smash', 'netDrop', 'spin']) {
    assert.ok(motion(0, kind).descent > 0.95)
    assert.ok(motion(0.17, kind).descent > 0.8)
    const centre = motion(impact, kind)
    at(impact, kind)
    assert.equal(mark.value, 1)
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
      assert.equal(mark.value, t < impact ? 0 : 1)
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
    for (const t of [impact, impact + 0.1, verdict, verdict + revealTime, duration]) {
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

test('Les plumes restent dans le cadre pendant toute la descente', () => {
  const { scene, camera, at } = build()
  const bird = scene.getObjectByName('Volant')
  const tip = new Vector3()
  for (const aspect of [390 / 844, 1, 16 / 9]) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    for (const kind of ['lift', 'slice', 'smash']) {
      for (let i = 0; i < impact * 60; i++) {
        at(i / 60, kind)
        camera.updateMatrixWorld()
        bird.updateMatrixWorld()
        for (let j = 0; j < 16; j++) {
          const a = (Math.PI * j) / 8
          tip.set(33 * Math.sin(a), 73, 33 * Math.cos(a)).applyMatrix4(bird.matrixWorld).project(camera)
          assert.ok(Math.abs(tip.x) < 0.94 && Math.abs(tip.y) < 0.94 && Math.abs(tip.z) < 1)
        }
      }
    }
  }
})

test('Les cinq doubles battements se rapprochent et cessent avant le contact, même avec une image tardive', () => {
  assert.equal(beats.length, 5)
  let gap = Infinity
  for (let i = 1; i < beats.length; i++) {
    const interval = beats[i] - beats[i - 1]
    assert.ok(interval > beatDuration && interval < gap)
    gap = interval
  }
  const quiet = impact - beats.at(-1) - beatDuration
  assert.ok(quiet > 0.11 && quiet < 0.3)
  for (const rate of [44100, 48000]) {
    const pulse = new Float32Array(Math.round(rate * beatDuration))
    fillHeartbeat(pulse, rate)
    const energy = (start, end) => pulse.slice(start * rate, end * rate).reduce((sum, v) => sum + v * v, 0)
    assert.ok(pulse.every((sample) => Math.abs(sample) < 1))
    assert.ok(energy(0, 0.19) > energy(0.205, beatDuration))
    assert.ok(energy(0.205, beatDuration) > 1)
    assert.equal(energy(0.19, 0.205), 0)
  }
})
