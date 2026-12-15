import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { liftStroke, musicLevel } from './mix.js'

// Measure the string contact and its first reflections over a fixed 100 ms.
function contact(name) {
  const pcm = readFileSync(new URL('./media/sounds/' + name + '.wav', import.meta.url))
  const offset = pcm.indexOf('data') + 8
  const samples = pcm.readUInt32LE(24) / 10
  return Float32Array.from({ length: samples }, (_, i) => pcm.readInt16LE(offset + i * 2) / 32768)
}

test('Les deux prises du smash ressortent sans écrêter la frappe', () => {
  for (const name of ['smash', 'attack']) {
    const input = contact(name)
    const power = new Float32Array(input.length)
    const ordinary = new Float32Array(input.length)
    liftStroke(input, power, true)
    liftStroke(input, ordinary, false)
    const energy = (clip) => clip.reduce((sum, v) => sum + v * v, 0)
    const gain = (clip) => 10 * Math.log10(energy(clip) / energy(input))
    assert.ok(gain(power) > 9 && gain(power) < 12)
    assert.ok(gain(ordinary) > 4 && gain(ordinary) < 7)
    assert.ok(power.every((v, i) => Math.abs(v) < 0.831 && Math.sign(v) === Math.sign(input[i])))
  }
})

test('Couper la musique reste prioritaire sur les changements de niveau du ralenti', () => {
  for (const during of [false, true]) assert.equal(musicLevel(0, during), 0)
  assert.ok(musicLevel(45, true) < musicLevel(45, false))
  assert.ok(musicLevel(45, false) < musicLevel(100, false))
  assert.equal(musicLevel(100, false), musicLevel(110, false))
})
