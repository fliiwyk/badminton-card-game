import { chime as synth, unlock as unlockAudio } from '../src/game/sound'

// Original recordings are short PCM clips bundled into the offline HTML.
const files = import.meta.glob('./media/sounds/*.wav', { eager: true, query: '?inline', import: 'default' })
const buffers = new Map()
let ctx, hall, master

// One short room response shared by all strokes. Delayed wall reflections
// are followed by a diffuse tail, with a different seed for each ear.
function gym(context) {
  const hz = context.sampleRate
  const impulse = context.createBuffer(2, Math.ceil(hz * 0.48), hz)
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel)
    let seed = 113 + channel,
      low = 0
    for (let i = Math.floor(hz * 0.036); i < data.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      low = 0.71 * low + 0.29 * (seed / 2147483648 - 1)
      data[i] = low * 0.023 * Math.exp((-13 * i) / hz)
    }
    for (const [ms, level] of [
      [17, 0.09],
      [31, -0.068],
      [52, 0.047],
      [78, -0.038],
    ]) {
      data[Math.round(((ms + channel * 3.3) * hz) / 1000)] += level
    }
  }
  const convolver = context.createConvolver()
  convolver.normalize = false
  convolver.buffer = impulse
  convolver.connect(master)
  return convolver
}

export function unlock() {
  const audio = unlockAudio()
  if (!audio || ctx) return
  ctx = audio
  master = ctx.createGain()
  master.connect(ctx.destination)
  hall = gym(ctx)
  for (const [path, url] of Object.entries(files)) {
    const name = path.split('/').pop().split('.')[0]
    fetch(url)
      .then((response) => response.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .then((clip) => buffers.set(name, clip))
      .catch(() => {
        /* Keep the original synthesized cue if decoding fails. */
      })
  }
}
export function mute(value) {
  if (master) master.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.006)
}

function sample(name, volume, rate, pan, room) {
  if (!buffers.has(name)) return false
  const source = ctx.createBufferSource(),
    gain = ctx.createGain()
  source.buffer = buffers.get(name)
  source.playbackRate.value = rate
  gain.gain.value = volume
  source.connect(gain)
  if (ctx.createStereoPanner) {
    const stereo = ctx.createStereoPanner()
    stereo.pan.value = pan
    gain.connect(stereo).connect(master)
  } else gain.connect(master)
  if (room) gain.connect(hall)
  source.start(ctx.currentTime)
  return true
}

// Recording, relative level and playback rate. Let the force of the stroke
// determine the sound, and its actual point of origin determine the pan.
const strings = {
  short_serv: ['soft', 0.34, 1.12],
  long_serv: ['high', 0.39, 0.96],
  drive: ['flat', 0.48, 1.11],
  attack: ['flat', 0.54, 1.03],
  rush: ['flat', 0.52, 1.18],
  smash: ['power', 0.68, 1.06],
  winningSmash: ['power', 0.74, 0.94],
  clear: ['high', 0.56, 1.03],
  lob: ['high', 0.47, 1.09],
  lift: ['high', 0.45, 0.92],
  defense: ['flat', 0.47, 0.92],
  slice: ['flat', 0.39, 1.26],
  drop: ['soft', 0.39, 0.94],
  netDrop: ['soft', 0.29, 1.19],
  block: ['soft', 0.42, 1.06],
}
export function chime(kind, motion) {
  if (kind === 'racket') {
    const [name, level, rate] = strings[motion.kind]
    if (!sample(name, level, rate, (motion.start[0] - 800) / 860, true)) synth('hit')
    return
  }
  if (kind === 'paper' || kind === 'draw' || kind === 'place') {
    const clip = kind === 'paper' ? 'slide' : kind
    const level = kind === 'draw' ? 0.26 : kind === 'place' ? 0.15 : motion ? 0.093 : 0.18
    const pan = motion?.pan ?? (kind === 'draw' ? 0.48 : kind === 'place' ? -0.52 : 0)
    if (!sample(clip, level, motion?.rate ?? 1, pan, false)) synth('paper', motion)
    return
  }
  synth(kind)
}
