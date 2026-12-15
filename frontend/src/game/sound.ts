// Short synthesized cues, no network requests or pre-recorded samples.
let context: AudioContext | undefined
export function unlock() {
  if (!window.AudioContext) return
  context ??= new AudioContext()
  if (context.state === 'suspended') void context.resume()
  return context
}
// A quiet, short brush as the card leaves the table. Use a separate noise
// source so enabling sound never advances the game's random sequence.
let paper: AudioBuffer | undefined
type PaperMotion = { pan: number; rate: number }
function slide(ctx: AudioContext, motion?: PaperMotion) {
  if (!paper) {
    paper = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.16), ctx.sampleRate)
    const data = paper.getChannelData(0)
    let seed = 1933
    for (let i = 0; i < data.length; ++i) {
      seed = Math.imul(1664525, seed) + 1013904223
      data[i] = ((seed >>> 0) / 2147483648 - 1) * Math.sin((Math.PI * i) / data.length) ** 2
    }
  }
  const source = ctx.createBufferSource(),
    tone = ctx.createBiquadFilter(),
    level = ctx.createGain()
  source.buffer = paper
  tone.type = 'bandpass'
  tone.frequency.setValueAtTime(2400, ctx.currentTime)
  tone.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.16)
  level.gain.value = 0.095
  source.connect(tone).connect(level)
  if (motion && ctx.createStereoPanner) {
    source.playbackRate.value = motion.rate
    const pan = ctx.createStereoPanner()
    pan.pan.value = motion.pan
    level.connect(pan).connect(ctx.destination)
  } else level.connect(ctx.destination)
  source.start(ctx.currentTime)
}
export function chime(kind: 'hit' | 'win' | 'lose' | 'click' | 'paper', motion?: PaperMotion) {
  if (!context) return
  const ctx = context
  if (kind === 'paper') return slide(ctx, motion)
  const notes = { hit: [740], click: [480], win: [554, 740, 988], lose: [370, 294] }[kind]
  notes.forEach((f, i) => {
    const at = ctx.currentTime + i * 0.108
    const osc = ctx.createOscillator(),
      gain = ctx.createGain()
    osc.type = kind === 'hit' ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(f, at)
    if (kind === 'hit') osc.frequency.exponentialRampToValueAtTime(160, at + 0.078)
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(0.12, at + 0.003)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + (kind === 'click' ? 0.058 : 0.22))
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(at)
    osc.stop(at + 0.24)
  })
}
