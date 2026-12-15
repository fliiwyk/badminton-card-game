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

export function musicLevel(volume, reviewing) {
  return Math.min(100, Math.max(0, volume)) * 0.0022 * (reviewing ? 0.28 : 1)
}
