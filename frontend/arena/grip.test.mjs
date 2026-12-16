import { test } from 'node:test'
import assert from 'node:assert/strict'
import { carry, handPose, returnFrame } from './grip.js'
import { placement } from './paper.js'

const home = { x: 220, y: 845, scale: 0.42, angle: -2 }
const pile = { x: 110, y: 466, scale: 0.36, angle: -3.5 }

test('Saisie au bord, déplacement et pose restent raccord, même après un geste court', () => {
  for (const distance of [12, 45, 122, 777]) {
    const mouse = carry(home, distance, -distance, false, false)
    const touch = carry(home, distance, -distance, true, false)
    assert.equal(mouse.pose.x, home.x + distance)
    assert.ok(touch.pose.y < mouse.pose.y)
    assert.ok(Math.abs(mouse.pose.yaw) <= 12)
    const drop = placement(mouse.pose, pile, 0, false, true, mouse.lift)
    assert.deepEqual(drop.pose, mouse.pose)
    assert.equal(drop.lift, mouse.lift)
    const flat = carry(home, distance, 0, false, true)
    assert.equal(flat.lift, 0)
    assert.equal(flat.pose.angle, home.angle)
    assert.equal(flat.pose.y, home.y)
  }
})

test('Un lâcher hors du terrain repose la carte sans dérive sur son emplacement', () => {
  const { pose, lift } = carry(home, 825, -416, true, false)
  assert.deepEqual(returnFrame(pose, home, lift, 0), { pose, lift })
  let last = pose.x
  for (let i = 1; i <= 30; i++) {
    const frame = returnFrame(pose, home, lift, i / 30)
    assert.ok(frame.pose.x <= last && frame.pose.x >= home.x)
    last = frame.pose.x
  }
  const end = returnFrame(pose, home, lift, 1)
  for (const k in home) assert.ok(Math.abs(end.pose[k] - home[k]) < 1e-8)
  assert.equal(end.lift, 0)
  assert.equal(Math.abs(end.pose.pitch) + Math.abs(end.pose.yaw), 0)
})

test('Les cartes se décalent en cascade dans la rangée et ensemble entre les rangées', () => {
  const next = { ...home, x: 380, angle: -1 }
  assert.deepEqual(handPose(home, next, 0, 0, 1), home)
  assert.deepEqual(handPose(home, next, 1, 10, 11), next)
  assert.ok(handPose(home, next, 0.45, 0, 7).x > handPose(home, next, 0.45, 6, 7).x)
  const row = { ...next, y: 610 }
  assert.deepEqual(handPose(home, row, 0.45, 0, 7), handPose(home, row, 0.45, 6, 7))
})
