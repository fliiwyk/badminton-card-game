import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { cards, newGame, play, step } from '../src/game/engine'
import { shot } from './strokes.js'
import { radius } from './review-scene.js'
import { build, deflection, duration, ground, impact, motion, release, verdict } from './service-scene.js'
import { describePoint } from './point.js'

test('Le bouchon entraîne les mailles puis retombe côté serveur avant le verdict', () => {
  assert.ok(impact < release && release < ground && ground < verdict && verdict < duration)
  assert.ok(deflection((impact + release) / 2) > 0.05)
  for (const kind of ['short_serv', 'long_serv']) {
    for (let i = 0; i <= duration * 240; i++) {
      const t = i / 240
      const { x, y } = motion(t, kind)
      const gap = deflection(t) - x - radius
      if (t < impact) assert.equal(deflection(t), 0)
      if (t >= impact && t <= release) assert.ok(Math.abs(gap) < 1e-10)
      else assert.ok(gap > 0)
      assert.ok(t < ground ? y > radius : y >= radius)
    }
    assert.equal(motion(ground, kind).y, radius)
    assert.ok(motion(duration, kind).x < -0.2)
    assert.ok(Math.abs(deflection(duration)) < 0.00001)
  }
})

test('Le ralenti au filet garde les plumes dans le cadre et se rejoue à la même pose après une pause', () => {
  const { scene, camera, at, keys } = build()
  const bird = scene.getObjectByName('Volant')
  const cloth = scene.getObjectByName('Filet').material.uniforms
  const point = new Vector3()
  const pose = (t) => {
    at(t, 'long_serv')
    bird.updateMatrixWorld()
    camera.updateMatrixWorld()
    return [
      ...bird.matrixWorld.elements,
      ...camera.matrixWorld.elements,
      cloth.bend.value,
      ...cloth.centre.value.toArray(),
    ]
  }
  for (const aspect of [390 / 844, 1, 16 / 9]) {
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    const poses = keys.map(pose)
    for (let i = keys.length - 1; i >= 0; i--) assert.deepEqual(pose(keys[i]), poses[i])
    for (let i = 0; i < duration * 60; i++) {
      assert.ok(pose(i / 60).every(Number.isFinite))
      for (let j = 0; j < 16; j++) {
        const a = (Math.PI * j) / 8
        point
          .set(33 * Math.sin(a), 73, 33 * Math.cos(a))
          .applyMatrix4(bird.matrixWorld)
          .project(camera)
        assert.ok(Math.abs(point.x) < 0.98 && Math.abs(point.y) < 0.98 && Math.abs(point.z) < 1)
      }
    }
  }
})

test('La carte Faute de service donne toujours le point au réceptionneur et arrête le tracé avant le filet', () => {
  const face = cards[52][0]
  for (const server of [0, 1]) {
    for (const service of [1, 2, 3, 4].flatMap((id) => cards[id])) {
      const g = newGame(5, true)
      g.turn = 1 - server
      g.server = server
      g.top = service
      g.hands[g.turn] = [52]
      const won = step(g, play(face))
      assert.equal(won.server, g.turn)
      assert.equal(won.scores[g.turn], 1)
      assert.equal(describePoint(won, ['Vous', 'Ordinateur']).title, 'Faute de service')
      const { start, end } = shot(won.top, won.turn, service).failedService
      assert.equal(Math.sign(start[0] - 800), Math.sign(end[0] - 800))
      assert.ok(Math.abs(end[0] - 800) < 50)
    }
  }
})
