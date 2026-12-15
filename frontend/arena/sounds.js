import { liftStroke } from './mix'
import { connectMusic, softenMusic } from './soundtrack'
import { chime as synth, unlock as unlockAudio } from '../src/game/sound'

// Original recordings are short PCM clips bundled into the offline HTML.
const files = import.meta.glob('./media/sounds/*.wav', { eager: true, query: '?inline', import: 'default' })
const buffers = new Map()
let ctx, master

export function unlock() {
  const audio = unlockAudio()
  if (!audio || ctx) return
  ctx = audio
  master = ctx.createGain()
  master.connect(ctx.destination)
  connectMusic(ctx, master)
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
}
export function mute(value) {
  if (master) master.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.006)
}

function sample(name, volume, rate = 1, pan = 0) {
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
  source.start(ctx.currentTime)
  return true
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

// Ten actual string contacts in one rally. Preserve their natural room tails
// and pitch. Alternate takes without consuming a draw from the game's RNG.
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
  defense: [0.56, 'flat', 'cut'],
  slice: [0.45, 'cut', 'overhead'],
  drop: [0.38, 'net', 'touch'],
  netDrop: [0.26, 'touch', 'net'],
  block: [0.43, 'touch', 'flat'],
}
const strikeNames = new Set(Object.values(recordings).flatMap(([, ...clips]) => clips))
const takes = new Map()
export function chime(kind, motion) {
  if (kind === 'racket') {
    const [level, ...names] = recordings[motion.kind]
    const take = takes.get(motion.kind) ?? 0
    takes.set(motion.kind, (take + 1) % names.length)
    softenMusic(Boolean(motion.impact))
    sample(names[take], level, 1, (motion.start[0] - 800) / 1040)
    return
  }
  // Foley for the slow-motion cork uses a pitched-down net touch.
  if (kind === 'cork') return sample('net', 0.32, 0.58, 0.06)
  if (kind === 'crowd') return sample('crowd', 0.55)
  if (kind === 'paper' || kind === 'draw' || kind === 'place') {
    const clip = kind === 'paper' ? 'slide' : kind
    const level = kind === 'draw' ? 0.4 : kind === 'place' ? 0.22 : motion ? 0.14 : 0.38
    const pan = motion?.pan ?? (kind === 'draw' ? 0.48 : kind === 'place' ? -0.52 : 0)
    if (!sample(clip, level, motion?.rate ?? 1, pan)) synth('paper', motion)
    return
  }
  synth(kind)
}
