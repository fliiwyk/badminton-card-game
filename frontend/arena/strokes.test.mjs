import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards } from '../src/game/engine'
import { position } from '../src/game/layout'
import { pose, route, shot } from './strokes.js'
import { flamePose } from './flame.js'
import { fillSmashAir } from './mix.js'

function checkZone(frame, zone, side) {
  const pos = position(zone, side)
  assert.ok(Math.abs((frame.x - 260) / 1080 - pos.x) < 1e-10)
  assert.ok(Math.abs((frame.y - 150) / 454 - pos.y) < 1e-10)
  assert.equal(frame.altitude, 0)
  assert.equal(Math.abs(frame.shake), 0)
}

test('Les 90 tracés restent dans les limites et rejoignent la zone imprimée dans les deux sens', () => {
  const faces = Object.values(cards)
    .flat()
    .filter((f) => f.from)
  assert.equal(faces.length, 90)
  for (const f of faces)
    for (const side of [0, 1]) {
      const stroke = shot(f, side)
      checkZone(pose(stroke, 0), f.from, 1 - side)
      checkZone(pose(stroke, 1), f.to, side)
      let last = 0
      for (let i = 0; i <= 60; i++) {
        const frame = pose(stroke, i / 60)
        assert.ok(frame.u >= last && frame.u <= 1)
        assert.ok(frame.y >= 184 && frame.y <= 570)
        assert.ok(
          [frame.x, frame.angle, frame.pitch, frame.roll, frame.altitude, frame.shake].every(Number.isFinite),
        )
        last = frame.u
      }
      assert.equal(pose(stroke, 1).path, route(stroke, 1).path)
    }
})

test('Un slice se courbe et garde le même tracé avec Point gagnant', () => {
  const face = cards[5][0]
  const slice = shot(face, 0)
  const half = route(slice, 0.5)
  assert.equal(Math.abs(half.y - (slice.start[1] + slice.end[1]) / 2), 65)
  assert.deepEqual(shot({ ...face, winPoint: 46 }, 0), slice)
  const other = route(shot(face, 1), 0.5)
  assert.ok(Math.abs(half.x + other.x - 1600) < 1e-8 && Math.abs(half.y + other.y - 754) < 1e-8)
})

test('Un dégagé monte, un amorti freine et seul le smash secoue le court après contact', () => {
  const [clear, drop, drive, smash] = [cards[9][0], cards[6][1], cards[14][1], cards[12][0]].map((f) =>
    shot(f, 1),
  )
  assert.ok(pose(clear, 0.5).altitude > pose(drive, 0.5).altitude * 6)
  assert.ok(pose(drop, 0.5).u > pose(drive, 0.5).u + 0.15)
  assert.ok(smash.time < drive.time && drive.time < drop.time && drop.time < clear.time)
  assert.equal(pose(smash, 0.5).shake, 0)
  const contact = pose(smash, (smash.time + 16) / smash.ms)
  assert.equal(contact.u, 1)
  assert.ok(Math.abs(contact.shake) > 1)
  assert.equal(pose(drive, 0.95).shake, 0)
})

test('Challenge OUT fige le dernier tracé et le Smash gagnant ne modifie aucune carte', () => {
  const lift = cards[10][1]
  assert.deepEqual(shot(cards[49][0], 1, { ...lift, winPoint: 46 }).challenged, shot(lift, 0))
  const winner = Object.freeze({ ...cards[53][0] })
  const visual = shot(winner, 1, lift)
  assert.deepEqual(visual.start, shot(lift, 0).end)
  assert.ok(visual.end[0] > 800)
  assert.equal(winner.to, undefined)
  const playedSmash = { ...winner, smashFrom: lift.to }
  assert.deepEqual(shot(playedSmash, 1), visual)
  assert.deepEqual(shot(cards[49][0], 0, playedSmash).challenged, visual)
  assert.equal(shot(cards[51][0], 0).ms, 0)
  assert.equal(shot(cards[52][0], 1).ms, 0)
})

test('Flammes uniquement en vol, dans les deux sens, plus grandes pour les deux smashs gagnants', () => {
  const smash = cards[12][0]
  for (const side of [0, 1]) {
    const simple = shot(smash, side)
    const combo = shot({ ...smash, winPoint: 46 }, side)
    const special = shot(cards[53][0], side, cards[10][0])
    assert.deepEqual(pose(simple, 0.42), pose(combo, 0.42))
    for (const stroke of [simple, combo, special]) {
      assert.equal(flamePose(stroke, pose(stroke, 0)), null)
      assert.equal(flamePose(stroke, pose(stroke, stroke.time / stroke.ms)), null)
      assert.equal(flamePose(stroke, pose(stroke, 1)), null)
      const frame = pose(stroke, 0.32)
      const trail = flamePose(stroke, frame)
      assert.ok(trail.length <= Math.hypot(frame.x - stroke.start[0], frame.y - stroke.start[1]) - 18)
      if (stroke === simple) assert.ok(trail.length < 100 && trail.width < 1)
      else assert.ok(trail.length > 170 && trail.width > 1)
    }
    for (const face of Object.values(cards)
      .flat()
      .filter((f) => f.from && f.move !== 'smash')) {
      const other = shot({ ...face, winPoint: 46 }, side)
      assert.equal(flamePose(other, pose(other, 0.4)), null)
    }
  }
})

test('Le souffle du smash laisse passer la frappe et se tait à la réception', () => {
  for (const rate of [44100, 48000]) {
    const data = new Float32Array(Math.round(rate * 0.385))
    fillSmashAir(data, rate)
    const peak = (part) => part.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
    assert.ok(peak(data) > 0.3 && peak(data) < 1)
    assert.ok(peak(data.slice(0, rate * 0.014)) < 0.02)
    assert.ok(peak(data.slice(-rate * 0.014)) < 0.02)
  }
})
