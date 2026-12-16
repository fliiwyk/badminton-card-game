import { fillSmashAir, liftStroke } from './mix'
import { beatDuration, fillHeartbeat } from './heartbeat'
import { connectMusic, softenMusic } from './soundtrack'
import { chime as synth, unlock as unlockAudio } from '../src/game/sound'

// Original recordings are short PCM clips bundled into the offline HTML.
const files = import.meta.glob('./media/sounds/*.wav', { eager: true, query: '?url', import: 'default' })
const buffers = new Map()
let ctx, master

export function unlock() {
  const audio = unlockAudio()
  if (!audio || ctx) return
  ctx = audio
  master = ctx.createGain()
  master.connect(ctx.destination)
  const beat = ctx.createBuffer(1, Math.round(ctx.sampleRate * beatDuration), ctx.sampleRate)
  fillHeartbeat(beat.getChannelData(0), ctx.sampleRate)
  buffers.set('heartbeat', beat)
  const air = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.385), ctx.sampleRate)
  fillSmashAir(air.getChannelData(0), ctx.sampleRate)
  buffers.set('smashAir', air)
  // One soft brush of nylon followed by the damped vibration of the cord.
  const net = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.27), ctx.sampleRate)
  const wave = net.getChannelData(0)
  let seed = 1207,
    low = 0,
    high = 0
  for (let i = 0; i < wave.length; i++) {
    const t = i / net.sampleRate
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    low += 0.32 * (seed / 2147483648 - 1 - low)
    high += 0.054 * (low - high)
    const ring = Math.sin(2 * Math.PI * 143 * t) + 0.36 * Math.sin(2 * Math.PI * 294 * t)
    wave[i] =
      (1 - Math.exp(-770 * t)) * ((low - high) * 0.63 * Math.exp(-47 * t) + ring * 0.24 * Math.exp(-24 * t))
  }
  buffers.set('netTouch', net)
  for (const [path, url] of Object.entries(files)) {
    const name = path.split('/').pop().split('.')[0]
    fetch(url)
      .then((response) => response.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .then((clip) => storeClip(name, clip))
      .catch(() => {
        /* Skip a missing stroke. Card movement still has a paper fallback. */
      })
  }
  // Give the short effects a head start over the full soundtrack.
  connectMusic(ctx, master)
}
export function mute(value) {
  if (master) master.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.006)
}

function sample(name, volume, rate = 1, pan = 0, endPan = pan) {
  if (!buffers.has(name)) return
  const source = ctx.createBufferSource(),
    gain = ctx.createGain()
  source.buffer = buffers.get(name)
  source.playbackRate.value = rate
  gain.gain.value = volume
  source.connect(gain)
  if (ctx.createStereoPanner) {
    const stereo = ctx.createStereoPanner()
    stereo.pan.setValueAtTime(pan, ctx.currentTime)
    if (endPan !== pan)
      stereo.pan.linearRampToValueAtTime(endPan, ctx.currentTime + source.buffer.duration / rate)
    gain.connect(stereo).connect(master)
  } else gain.connect(master)
  source.start(ctx.currentTime)
  return () => {
    gain.gain.setTargetAtTime(0, ctx.currentTime, 0.003)
    source.stop(ctx.currentTime + 0.018)
  }
}

// Decode and master the short mono recordings once, outside the animation loop.
// The same attack take can accompany either a drive or a much harder smash.
function storeClip(name, clip) {
  buffers.set(name, clip)
  for (const prefix of ['', 'power:']) {
    const key = prefix + name
    if (!strikeNames.has(key)) continue
    const processed = ctx.createBuffer(1, clip.length, clip.sampleRate)
    liftStroke(clip.getChannelData(0), processed.getChannelData(0), prefix !== '')
    buffers.set(key, processed)
  }
}

// Alternate rally recordings and the two brushed edits without consuming
// a draw from the game's RNG.
const recordings = {
  short_serv: [0.37, 'touch', 'net'],
  long_serv: [0.57, 'service', 'long'],
  drive: [0.66, 'flat', 'attack'],
  attack: [0.72, 'attack', 'overhead'],
  rush: [0.66, 'overhead', 'flat'],
  smash: [0.97, 'power:smash', 'power:attack'],
  winningSmash: [1, 'power:smash'],
  clear: [0.76, 'clear', 'long'],
  lob: [0.59, 'long', 'service'],
  lift: [0.65, 'service', 'clear'],
  defense: [0.56, 'flat', 'clear'],
  slice: [0.53, 'slice-a', 'slice-b'],
  drop: [0.38, 'net', 'touch'],
  netDrop: [0.26, 'touch', 'net'],
  block: [0.43, 'touch', 'flat'],
}
const strikeNames = new Set(Object.values(recordings).flatMap(([, ...clips]) => clips))
const takes = new Map()
export function chime(kind, motion) {
  if (kind === 'netTouch') return sample('netTouch', 0.64)
  if (kind === 'racket') {
    const power = motion.fire === 2
    const stroke = power ? 'winningSmash' : motion.kind
    const [level, ...names] = recordings[stroke]
    const take = takes.get(stroke) ?? 0
    takes.set(stroke, (take + 1) % names.length)
    softenMusic(Boolean(motion.impact))
    const pan = (motion.start[0] - 800) / 1040
    sample(names[take], level, 1, pan)
    if (power && buffers.has('smashAir'))
      sample(
        'smashAir',
        0.52,
        (buffers.get('smashAir').duration * 1000) / motion.time,
        (motion.start[0] - 800) / 700,
        (motion.end[0] - 800) / 700,
      )
    return
  }
  if (kind === 'heartbeat') return sample('heartbeat', 0.39 + 0.045 * motion, 1 + 0.009 * motion)
  if (kind === 'paper' || kind === 'draw' || kind === 'place') {
    const clip = kind === 'paper' ? 'slide' : kind
    const level = kind === 'draw' ? 0.4 : kind === 'place' ? 0.22 : motion ? 0.14 : 0.38
    const pan = motion?.pan ?? (kind === 'draw' ? 0.48 : kind === 'place' ? -0.52 : 0)
    if (!sample(clip, level, motion?.rate ?? 1, pan)) synth('paper', motion)
    return
  }
  synth(kind)
}
