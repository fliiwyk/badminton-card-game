import hall from './media/club-hall.mp3?url'
import { hallLevel, joinHallLoop } from './mix'

let ctx, bus, loading, source
let target = 0

export function connectHall(context, master) {
  ctx = context
  bus = ctx.createGain()
  bus.gain.value = 0
  bus.connect(master)
  sync()
}

export function setHall(volume, scene) {
  const gain = hallLevel(volume, scene)
  if (gain === target) return
  target = gain
  sync()
}

function sync() {
  if (!ctx) return
  if (source) {
    const fade = target ? 0.24 : document.hidden ? 0.01 : 0.075
    bus.gain.setTargetAtTime(target, ctx.currentTime, fade)
    return
  }
  if (!target || loading) return
  loading = fetch(hall, { priority: 'low' })
    .then((r) => r.arrayBuffer())
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((buffer) => {
      const { start, end } = joinHallLoop(buffer)
      source = ctx.createBufferSource()
      source.buffer = buffer
      source.loop = true
      source.loopStart = start
      source.loopEnd = end
      source.connect(bus)
      source.start(ctx.currentTime, start)
      // State can change while decoding. Fade in only if still audible.
      sync()
    })
    .catch(() => {
      loading = null
      source = null
    })
}
