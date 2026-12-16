import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fillToken, hallLevel, joinCourtsideLoop, joinHallLoop, liftStroke, musicLevel } from './mix.js'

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
  assert.equal(musicLevel(100, true), 0)
  assert.ok(musicLevel(45, false) > 0)
  assert.ok(musicLevel(45, false) < musicLevel(100, false))
  assert.equal(musicLevel(100, false), musicLevel(110, false))
})

test('Le frottement suit le contact des deux slices et retombe vite', () => {
  const a = contact('slice-a')
  const b = contact('slice-b')
  assert.notDeepEqual(a, b)
  for (const clip of [a, b]) {
    const ms = clip.length / 100
    const energy = (start) => clip.slice(start * ms, (start + 20) * ms).reduce((sum, v) => sum + v * v, 0)
    assert.ok(clip.every((v) => Math.abs(v) < 0.98))
    assert.ok(energy(10) > energy(30))
    assert.ok(energy(30) > 4 * energy(80))
  }
})

test('Courtside Cards garde 40 mesures au raccord stéréo et préserve le premier temps', () => {
  for (const sampleRate of [44100, 48000]) {
    const period = 96 * sampleRate
    const length = period + Math.round(0.026 * sampleRate)
    const channels = [new Float32Array(length), new Float32Array(length)]
    for (const [i, data] of channels.entries()) {
      data.fill(i ? -0.5 : 0.5, period)
      data.fill(i ? 0.01 : -0.01, 0, Math.round(0.024 * sampleRate))
      data[Math.round(0.025 * sampleRate)] = 0.75
    }
    const { start, end } = joinCourtsideLoop({
      sampleRate, length, numberOfChannels: 2, getChannelData: (i) => channels[i],
    })
    assert.equal(end - start, 96)
    for (const data of channels) {
      assert.equal(data[Math.round(end * sampleRate) - 1], data[Math.round(start * sampleRate)])
      assert.equal(data[Math.round(0.025 * sampleRate)], 0.75)
    }
  }
})

test('Le gymnase reste en retrait de la musique, y compris au dernier point', () => {
  const song = -15.2 + 20 * Math.log10(musicLevel(45, false))
  const room = (scene) => -18.7 + 20 * Math.log10(hallLevel(20, scene))
  assert.ok(song - room('play') > 12)
  assert.ok(room('set') > room('play') && room('over') > room('set'))
  assert.ok(song - room('over') > 7)
  for (const scene of ['play', 'set', 'over']) {
    assert.equal(hallLevel(0, scene), 0)
    assert.equal(hallLevel(-5, scene), 0)
    assert.equal(hallLevel(120, scene), hallLevel(100, scene))
  }
})

test('Le gymnase boucle sur 22 secondes sans silence entre les deux raccords', () => {
  for (const sampleRate of [24000, 44100, 48000]) {
    const length = Math.round(22.5 * sampleRate)
    const channels = [new Float32Array(length), new Float32Array(length)]
    for (const [i, data] of channels.entries()) data.fill(i ? -0.02 : 0.02, 0, sampleRate)
    const { start, end } = joinHallLoop({
      sampleRate, length, numberOfChannels: 2, getChannelData: (i) => channels[i],
    })
    assert.deepEqual([start, end], [0.25, 22.25])
    for (const data of channels) {
      assert.equal(data[end * sampleRate - 1], data[start * sampleRate])
      assert.ok(Math.abs(data[end * sampleRate - 1]) > 0.01)
    }
  }
})

test('Le métal du jeton résonne en vol et s’amortit à la réception', () => {
  for (const rate of [44100, 48000]) {
    const tone = (flip) => {
      const samples = new Float32Array(Math.round(rate * (flip ? 0.47 : 0.14)))
      fillToken(samples, rate, flip)
      assert.ok(samples.every((v) => Math.abs(v) < 1))
      assert.ok(Math.abs(samples.at(-1)) < 0.001)
      return samples.slice(rate / 10).reduce((sum, v) => sum + v * v, 0)
    }
    assert.ok(tone(true) > 100 * tone(false))
  }
})
