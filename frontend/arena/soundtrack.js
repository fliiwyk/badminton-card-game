import song from './media/courtside-cards.mp3?url'
import { musicLevel, joinCourtsideLoop } from './mix'

// The browser unlocks Web Audio on the first gesture. One stereo source stays
// in time across menus, new rallies and pauses. The master controls all audio.
let ctx, level, duck, tone, loading, ready, loop
let volume = 0,
  reviewing = false,
  deciding = false

function sync() {
  if (!ctx) return
  const gain = document.hidden ? 0 : musicLevel(volume, reviewing, deciding)
  level.gain.setTargetAtTime(gain, ctx.currentTime, volume && !document.hidden ? 0.09 : 0.012)
  if (!gain || loop) return
  if (!ready) return prepareMusic()
  loop = ctx.createBufferSource()
  const { start, end } = joinCourtsideLoop(ready)
  loop.buffer = ready
  loop.loopStart = start
  loop.loopEnd = end
  loop.loop = true
  loop.connect(duck)
  loop.start(ctx.currentTime)
}

// Fetch once the opening is playing. Wait for the menu before the first beat.
export function prepareMusic() {
  if (!ctx || loading) return
  loading = fetch(song, { priority: 'low' })
    .then((r) => r.arrayBuffer())
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((buffer) => {
      ready = buffer
      sync()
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
  tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.Q.value = -3
  tone.frequency.value = deciding ? 820 : 20000
  duck.connect(tone).connect(level).connect(master)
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
// Pull the upper registers out of the same loop. Racket, paper and
// heartbeat bypass the music bus, so their attacks remain clear.
export function matchMusic(active) {
  if (deciding === active) return
  deciding = active
  if (tone) tone.frequency.setTargetAtTime(active ? 820 : 20000, ctx.currentTime, active ? 0.13 : 0.22)
  sync()
}
export function softenMusic(smash) {
  if (!duck) return
  const now = ctx.currentTime
  duck.gain.cancelScheduledValues(now)
  duck.gain.setTargetAtTime(smash ? 0.32 : 0.63, now, 0.006)
  duck.gain.setTargetAtTime(1, now + (smash ? 0.21 : 0.12), 0.15)
}
