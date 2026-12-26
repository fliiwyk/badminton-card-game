import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cards } from '../src/game/engine'
import { position } from '../src/game/layout'
import { pose, route, shot } from './strokes.js'
import { flamePose } from './flame.js'
import { goldPose } from './gold-trail.js'
import { swirlPose } from './swirl.js'
import { fillSmashAir } from './mix.js'

function checkZone(frame, zone, side) {
  const pos = position(zone, side)
  // Deep shuttles go past the printed spot, into the back alley.
  const x = zone.startsWith('long') ? (side ? 1296 : 304) : 260 + pos.x * 1080
  assert.ok(Math.abs(frame.x - x) < 1e-9)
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

test('Au fond du court, le bouchon tombe dans le couloir arrière sans sortir du terrain', () => {
  const deep = Object.values(cards)
    .flat()
    .filter((f) => f.to?.startsWith('long'))
  assert.ok(deep.length > 0)
  for (const f of deep)
    for (const side of [0, 1]) {
      const { x, angle } = pose(shot(f, side), 1)
      const tip = x + 28 * Math.cos(angle)
      const fromBaseline = side ? 1340 - tip : tip - 260
      // The alley is 64 units deep. Keep the 16-unit cork clear of both lines.
      assert.ok(fromBaseline > 5 && fromBaseline + 16 < 61, f.move + ' ' + fromBaseline)
    }
})

test('Un slice se courbe et garde le même tracé avec Point gagnant', () => {
  const face = cards[5][0]
  const slice = shot(face, 0)
  const half = route(slice, 0.5)
  assert.equal(Math.abs(half.y - (slice.start[1] + slice.end[1]) / 2), 65)
  assert.deepEqual(shot({ ...face, winPoint: 46 }, 0), { ...slice, golden: true })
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
  const bonus = { ...lift, winPoint: 46 }
  const challenged = shot(cards[49][0], 1, bonus).challenged
  assert.deepEqual(challenged, shot(bonus, 0))
  assert.deepEqual(pose(challenged, 1), pose(shot(lift, 0), 1))
  assert.equal(goldPose(challenged, pose(challenged, 1)), null)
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

test('La traînée dorée suit chaque coup avec Point gagnant et disparaît au contact', () => {
  for (const side of [0, 1]) {
    for (const face of Object.values(cards)
      .flat()
      .filter((f) => f.from && f.id > 4)) {
      const simple = shot(face, side)
      const combo = shot({ ...face, winPoint: 48 }, side)
      assert.equal(goldPose(simple, pose(simple, 0.3)), null)
      assert.equal(goldPose(combo, pose(combo, 0)), null)
      assert.equal(goldPose(combo, pose(combo, combo.time / combo.ms)), null)
      for (const t of [0.05, 0.35, 0.8, 0.98]) {
        const progress = (t * combo.time) / combo.ms
        const frame = pose(combo, progress)
        assert.deepEqual(frame, pose(simple, progress))
        const trail = goldPose(combo, frame)
        assert.ok(trail && Object.values(trail).every(Number.isFinite))
        // Check both the tail and the midpoint of the tapered curve.
        const { tx, ty, cy } = trail
        const u = (tx - combo.start[0]) / (combo.end[0] - combo.start[0])
        assert.ok(u >= 0 && u < frame.u)
        assert.ok(Math.abs(route(combo, u).y - ty) < 1e-8)
        const mid = route(combo, (u + frame.u) / 2)
        assert.ok(Math.abs(mid.y - (ty + 2 * cy + frame.y) / 4) < 1e-8)
      }
    }
    const special = shot(cards[53][0], side, cards[10][0])
    assert.ok(goldPose(special, pose(special, 0.3)))
    assert.equal(goldPose(special, pose(special, 1)), null)
    assert.equal(goldPose(shot(cards[51][0], side)), null)
  }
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

test('Seul le Spin fait tournoyer le volant, sur le tracé et dans le temps d’un contre-amorti', () => {
  const faces = Object.values(cards)
    .flat()
    .filter((f) => f.from)
  for (const face of faces)
    for (const side of [0, 1]) {
      const stroke = shot(face, side)
      const plain = shot({ ...face, move: 'netDrop' }, side)
      if (face.move === 'spin') {
        assert.equal(stroke.ms, plain.ms)
        assert.ok(pose(stroke, 1).roll > 5 * pose(plain, 1).roll)
      }
      for (const t of [0, 1]) {
        assert.ok(Math.abs(pose(stroke, t).tumble) < 1e-9)
        assert.equal(swirlPose(stroke, pose(stroke, t)), null)
      }
      let sway = 0
      for (const t of [0.02, 0.1, 0.3, 0.5, 0.7, 0.9, 0.99]) {
        const frame = pose(stroke, t)
        const threads = swirlPose(stroke, frame)
        sway = Math.max(sway, Math.abs(frame.tumble))
        if (face.move !== 'spin') {
          assert.equal(threads, null)
          assert.equal(frame.tumble, 0)
          continue
        }
        const { x, y, u, altitude, path } = pose(plain, t)
        assert.deepEqual([frame.x, frame.y, frame.u, frame.altitude, frame.path], [x, y, u, altitude, path])
        // The threads stay around the part of the path already covered.
        const [dx, dy] = [stroke.end[0] - stroke.start[0], stroke.end[1] - stroke.start[1]]
        const length = Math.hypot(dx, dy)
        for (const [px, py] of threads.flat()) {
          const [ax, ay] = [px - stroke.start[0], py - stroke.start[1]]
          const along = (ax * dx + ay * dy) / length ** 2
          assert.ok(along > -1e-9 && along <= frame.u + 1e-9)
          assert.ok(Math.abs(ax * dy - ay * dx) / length < 17.01)
        }
      }
      // The cork sways clearly, yet always leads the shuttle.
      if (face.move === 'spin') assert.ok(sway > 0.4 && sway < 0.7)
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

test('Le freinage, le sommet et l’inclinaison distinguent le dégagé, l’amorti et le drive', () => {
  const [clear, drop, drive] = [cards[9][0], cards[6][1], cards[14][1]].map((f) => shot(f, 1))
  assert.ok(pose(clear, 0.4).altitude > pose(clear, 0.6).altitude)
  assert.ok(pose(drop, 0.4).altitude < pose(drop, 0.6).altitude)
  assert.ok(pose(clear, 0.1).pitch < 0 && pose(clear, 0.8).pitch > 0)
  assert.ok(pose(drop, 1).pitch > 2 * pose(drive, 1).pitch)
  for (const stroke of [clear, drop, drive]) {
    let last = 0
    let speed = Infinity
    for (let i = 1; i <= 90; i++) {
      const current = pose(stroke, i / 90).u
      assert.ok(current > last && current - last < speed)
      speed = current - last
      last = current
    }
  }
})

test('Chaque tracé connaît le joueur qui frappe, y compris un coup contesté ou un service manqué', () => {
  for (const side of [0, 1]) {
    assert.equal(shot(cards[9][0], side).player, 1 - side)
    assert.equal(shot(cards[53][0], side, cards[10][0]).player, 1 - side)
    assert.equal(shot(cards[49][0], side, { ...cards[10][1], winPoint: 46 }).challenged.player, side)
    assert.equal(shot(cards[52][0], side, cards[2][1]).failedService.player, side)
  }
})

test('La diagonale allonge le vol sans déplacer la cible ni modifier le bonus', () => {
  const base = { move: 'drive', from: 'midLeft' }
  const line = shot({ ...base, to: 'midRight' }, 1)
  const cross = shot({ ...base, to: 'midLeft' }, 1)
  assert.ok(cross.time > line.time)
  checkZone(pose(cross, 1), 'midLeft', 1)
})
