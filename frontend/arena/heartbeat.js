// One paired heart sound, rendered once per audio context. The first pulse
// is deeper and broader. The second is shorter, with a slightly higher pitch.
// Damped resonances keep the beat audible on small speakers without a click.
export const beatDuration = 0.37

export function fillHeartbeat(data, rate) {
  function pulse(start, length, pitch, strength) {
    const offset = Math.round(start * rate)
    const count = Math.round((start + length) * rate) - offset
    for (let i = 0; i < count; i++) {
      const t = i / rate
      const u = t / length
      const env = (1 - Math.exp(-t * 180)) ** 2 * (1 - u) ** 3
      const wave = 2 * Math.PI * pitch * (t + 0.011 * (1 - Math.exp(-t * 41)))
      const body = Math.sin(wave) + 0.38 * Math.sin(1.43 * wave + 0.8)
      const texture = 0.45 * Math.sin(2.18 * wave - 0.55) + 0.23 * Math.sin(3.21 * wave)
      data[offset + i] += strength * env * (body + (1 - u) * texture)
    }
  }
  pulse(0, 0.19, 53, 0.84)
  pulse(0.205, 0.165, 68, 0.61)
}
