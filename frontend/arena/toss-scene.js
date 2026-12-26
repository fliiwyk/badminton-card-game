import { Euler, Matrix4, MathUtils } from 'three'

const { clamp, smoothstep } = MathUtils
const pi = Math.PI
export const diameter = 0.042
export const thickness = 0.0038
export const launch = 0.12
export const contact = 1.64
export const settled = 2.03

// The draw is independent of the shuffle. A single bit selects the face,
// never the winner directly. Violet = 0, orange = 1.
export function drawFace(choice, byte = crypto.getRandomValues(new Uint8Array(1))[0]) {
  const face = byte & 1
  return { face, server: face === choice ? 0 : 1 }
}
// The colour of the player on this screen, once either side has picked.
export const ownColor = ({ picker, seat, choice }) => (picker === seat ? choice : 1 - choice)

// Orthographic close-up in metres. The selected token lifts off its slot,
// tumbles around the horizontal axis, then rocks to rest on its bevel.
export function tossPose(time, choice, face) {
  const side = choice ? 1 : -1
  const u = clamp((time - launch) / (contact - launch), 0, 1)
  const hit = clamp((time - contact) / (settled - contact), 0, 1)
  const reach = 4 * u * (1 - u)
  const press = time < launch ? Math.sin(pi * Math.max(time / launch, 0)) : 0
  const settle = Math.sin(hit * 3 * pi) * (1 - hit) ** 2
  const zoom = 1 + 0.34 * reach + 0.23 * smoothstep(u, 0, 1) - 0.045 * press
  // Slight slow motion near the apex. Either finish has the same duration.
  const turns = u + 0.048 * Math.sin(2 * pi * u)
  const flip = pi * (choice + (face === choice ? 8 : 9) * turns)
  const pitch = flip - 0.17 + 0.12 * u + 0.28 * settle
  const yaw = side * (-0.33 * (1 - u) + 0.38 * reach * Math.sin(3 * pi * u) + 0.17 * settle)
  const roll = side * (0.075 * (1 - u) - 0.3 * reach + 0.04 * settle)
  const rotation = new Matrix4().makeRotationFromEuler(new Euler(pitch, yaw, roll, 'ZYX'))
  const lift = diameter * (0.8 * reach + 0.09 * Math.abs(settle) - 0.04 * press)
  return {
    rotation, zoom, lift,
    x: diameter * side * 0.64 * (1 - u),
    y: -lift + diameter * 0.045 * u,
  }
}
