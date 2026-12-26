import { fillSmashAir, fillToken, liftStroke } from './mix'
import { beatDuration, fillHeartbeat } from './heartbeat'
import { connectHall } from './hall'
import { connectMusic, softenMusic } from './soundtrack'
import { chime as synth, unlock as unlockAudio } from '../src/game/sound'

// Short recordings and the net replay are bundled into the offline HTML.
const files = import.meta.glob('./media/sounds/*.{wav,mp3}', {
  eager: true, query: '?url', import: 'default',
})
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
  connectHall(ctx, master)
}
export function mute(value) {
  if (master) master.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.006)
}

function sample(name, volume, rate = 1, pan = 0, endPan = pan, offset = 0) {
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
  if (offset > 0) {
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.006)
  }
  source.start(ctx.currentTime, offset)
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
  spin: [0.26, 'touch', 'net'],
  block: [0.43, 'touch', 'flat'],
}
const strikeNames = new Set(Object.values(recordings).flatMap(([, ...clips]) => clips))
const takes = new Map()
function tokenSound(kind) {
  if (!ctx) return
  const flip = kind === 'flip'
  const name = flip ? 'token-air' : 'token-contact'
  if (!buffers.has(name)) {
    const clip = ctx.createBuffer(1, Math.round(ctx.sampleRate * (flip ? 0.47 : 0.14)), ctx.sampleRate)
    fillToken(clip.getChannelData(0), ctx.sampleRate, flip)
    buffers.set(name, clip)
  }
  sample(name, kind === 'rock' ? 0.085 : flip ? 0.21 : 0.26, kind === 'rock' ? 0.92 : 1)
}
export function chime(kind, motion) {
  if (['flip', 'land', 'rock'].includes(kind)) return tokenSound(kind)
  if (kind === 'serviceFault') return sample('service-fault', 0.98, 1, 0, 0, motion)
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
