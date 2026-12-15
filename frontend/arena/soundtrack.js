import song from './media/courtside-cards.mp3?inline'
import { musicLevel, joinCourtsideLoop } from './mix'

// The browser unlocks Web Audio on the first gesture. One stereo source stays
// in time across menus, new rallies and pauses. The master controls all audio.
let ctx, level, duck, loading
let volume = 0,
  reviewing = false

function sync() {
  if (!ctx) return
  const gain = document.hidden ? 0 : musicLevel(volume, reviewing)
  level.gain.setTargetAtTime(gain, ctx.currentTime, volume && !document.hidden ? 0.09 : 0.012)
  if (!gain || loading) return
  loading = fetch(song)
    .then((r) => r.arrayBuffer())
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((buffer) => {
      const loop = ctx.createBufferSource()
      const { start, end } = joinCourtsideLoop(buffer)
      loop.buffer = buffer
      loop.loopStart = start
      loop.loopEnd = end
      loop.loop = true
      loop.connect(duck)
      loop.start(ctx.currentTime)
    })
    .catch(() => {
      loading = null
    })
}

export function connectMusic(context, master) {
  ctx = context
  duck = ctx.createGain()
  level = ctx.createGain()
  level.gain.value = 0
  duck.connect(level).connect(master)
  document.addEventListener('visibilitychange', sync)
  sync()
}

export function setMusic(value) {
  volume = value
  sync()
}
export function reviewMusic(active) {
  reviewing = active
  sync()
}
export function softenMusic(smash) {
  if (!duck) return
  const now = ctx.currentTime
  duck.gain.cancelScheduledValues(now)
  duck.gain.setTargetAtTime(smash ? 0.32 : 0.63, now, 0.006)
  duck.gain.setTargetAtTime(1, now + (smash ? 0.21 : 0.12), 0.15)
}
