import { test } from 'node:test'
import assert from 'node:assert/strict'
import { drawFace, ownColor, launch, contact, settled, tossPose } from './toss-scene.js'
import { newGame } from '../src/game/engine.ts'

test('Chaque choix gagne sur 128 octets sur 256 et sert uniquement sur sa couleur', () => {
  for (const choice of [0, 1]) {
    const count = [0, 0]
    for (let byte = 0; byte < 256; byte++) {
      const { face, server } = drawFace(choice, byte)
      assert.equal(server, face === choice ? 0 : 1)
      count[server]++
    }
    assert.deepEqual(count, [128, 128])
  }
})

test('Les deux faces du jeton, le serveur et le premier retour concordent', () => {
  for (const choice of [0, 1]) {
    for (const outcome of [0, 1]) {
      const { face, server } = drawFace(choice, outcome)
      const pose = (t) => tossPose(t, choice, face)
      const visible = (t) => Number(pose(t).rotation.elements[10] < 0)
      assert.equal(visible(0), choice)
      assert.equal(visible(contact), face)
      assert.equal(visible(settled), face)
      assert.equal(Math.abs(pose(settled).x), 0)
      assert.equal(Math.abs(pose(settled).lift), 0)
      const g = newGame(7, false, server)
      assert.equal(g.history[0].player, server)
      assert.equal(g.turn, 1 - server)
    }
  }
})

test('Le jeton tourne et rejoint la même pose quel que soit le sens de lecture', () => {
  const times = [0, launch, 0.28, 0.88, 1.15, contact, 1.77, settled]
  for (const choice of [0, 1]) {
    assert.deepEqual(tossPose(0, choice, 0), tossPose(0, choice, 1))
    for (const face of [0, 1]) {
      const pose = (time) => tossPose(time, choice, face)
      const forward = times.map(pose)
      assert.deepEqual([...times].reverse().map(pose).reverse(), forward)
      assert.ok(forward.every(({ rotation }) => Math.abs(rotation.determinant() - 1) < 1e-10))
      let crossings = 0
      let front = choice === 0
      for (let frame = 1; frame <= 126; frame++) {
        const { rotation } = pose(frame / 60)
        const next = rotation.elements[10] > 0
        if (front !== next) crossings++
        front = next
      }
      assert.equal(crossings, face === choice ? 8 : 9)
    }
  }
})

test('En ligne, les deux écrans donnent à chacun sa couleur, quel que soit celui qui choisit', () => {
  for (const picker of [0, 1])
    for (const choice of [0, 1]) {
      const [host, guest] = [0, 1].map((seat) => ownColor({ picker, seat, choice }))
      assert.equal(host, 1 - guest)
      assert.equal([host, guest][picker], choice)
    }
})
