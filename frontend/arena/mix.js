// Boost the quieter string resonance while leaving room for the music. A soft
// knee progressively reduces gain on the first few milliseconds of a strike.
export function liftStroke(input, output, smash) {
  const drive = smash ? 4.7 : 2.1
  for (let i = 0; i < input.length; i++) {
    const x = input[i] * drive
    const excess = Math.abs(x) - 0.43
    output[i] = excess <= 0 ? x : Math.sign(x) * (0.43 - 0.4 * Math.expm1(-excess / 0.4))
  }
}

// A short sweep of air behind the recorded string impact. The filter opens
// as the shuttle passes the net and closes before it reaches the floor.
export function fillSmashAir(data, rate) {
  let seed = 7521,
    low = 0,
    high = 0,
    body = 0
  for (let i = 0; i < data.length; i++) {
    const u = i / data.length
    const t = i / rate
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const noise = seed / 2147483648 - 1
    const peak = Math.exp(-(((u - 0.39) / 0.19) ** 2))
    high += (1 - Math.exp((-2 * Math.PI * (940 + 3200 * peak)) / rate)) * (noise - high)
    low += (1 - Math.exp((-2 * Math.PI * 355) / rate)) * (high - low)
    body += (1 - Math.exp((-2 * Math.PI * 102) / rate)) * (low - body)
    const pressure = Math.sin(2 * Math.PI * (148 * t - 96 * t * t)) * Math.exp(-12 * t)
    const air = (high - low) * 0.48 + (low - body) * 2.4 + body * 1.7
    data[i] = Math.tanh(air + pressure) * Math.sin(Math.PI * u) ** 2 * (1.2 - u)
  }
}

export function musicLevel(volume, reviewing, deciding = false) {
  // Courtside Cards measures −15.2 LUFS. At 45%, aim for −36.8 behind play.
  return reviewing ? 0 : Math.min(100, Math.max(0, volume)) * 0.00185 * (deciding ? 0.68 : 1)
}

// At 20%, the room (−18.7 LUFS) sits about 12 dB below the default music.
// The first deuce and the last point bring the spectators a little closer.
export function hallLevel(volume, scene) {
  const ratio = { play: 1, set: 1.4, over: 1.65, moneytime: 1.85 }[scene] ?? 0
  return Math.min(100, Math.max(0, volume)) * 0.0015 * ratio
}

// 40 bars at 100 BPM. This MP3 has 26 ms of padding and the first beat
// starts at 25 ms. Blend into its quiet lead-in, keeping the beat intact.
export function joinCourtsideLoop(buffer) {
  return joinLoop(buffer, 96, 0.022, 0.008)
}

// The recording repeats with a quarter second of identical audio at both
// ends. Crossfade inside that overlap, away from decoder padding.
export function joinHallLoop(buffer) {
  return joinLoop(buffer, 22, 0.25, 0.08)
}

function joinLoop(buffer, duration, offset, overlap) {
  const period = duration * buffer.sampleRate
  const head = Math.min(Math.round(offset * buffer.sampleRate), buffer.length - period)
  if (head <= 0) return { start: 0, end: buffer.duration }
  const fade = Math.min(head, Math.round(overlap * buffer.sampleRate))
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel)
    for (let i = head - fade; i < head; i++) {
      const weight = (head - i - 1) / fade
      data[period + i] = data[period + i] * weight + data[i] * (1 - weight)
    }
  }
  return { start: head / buffer.sampleRate, end: (period + head) / buffer.sampleRate }
}

// A short rim click excites two closely spaced resonances of the metal.
// Contact with the floor damps the ringing and adds a low thump.
export function fillToken(data, rate, airborne) {
  let seed = 3405
  const tau = 2 * Math.PI
  for (let i = 0; i < data.length; i++) {
    const t = i / rate
    const a = tau * t
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const tick = (seed / 2147483648 - 1) * 0.6 * Math.exp(-530 * t)
    const ring = 0.14 * Math.sin(a * 2482) + 0.12 * Math.sin(a * 2517 + 0.2)
    const edge = 0.16 * Math.sin(a * 4163) + 0.09 * Math.sin(a * 6588)
    const body = 0.41 * Math.sin(a * 287) + 0.29 * Math.sin(a * 758)
    const decay = Math.exp(-(airborne ? 15 : 83) * t)
    const hit = tick + body * (airborne ? 0.25 : 1) * Math.exp(-140 * t)
    data[i] = 0.75 * (1 - Math.exp(-4000 * t)) * (hit + decay * (ring + edge * Math.exp(-34 * t)))
  }
}
