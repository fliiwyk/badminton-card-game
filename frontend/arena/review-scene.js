import * as T from 'three'
import { buildBird } from './review-bird.js'
import { makeGrain, makeMat } from './review-mat.js'

const { lerp: mix, smoothstep: ease } = T.MathUtils
export const duration = 4.65
export const impact = 3.12
export const verdict = 3.68
export const beats = [0.12, 0.84, 1.49, 2.06, 2.56]
export const revealTime = 0.14
export const radius = 0.013
export const landing = 0.017
// A shuttle that touches the 40 mm stripe is in. Its whole mark is on the paint.
export const goodLanding = -0.013

// A macro reconstruction of the card decision, not a second scoring system.
// Centre of the hemisphere, in metres. After the first touch the cork rebounds
// and the skirt pitches forward. Shorter shots descend more vertically.
export function motion(t, kind, spot = landing) {
  // Start a metre above the mat. Ease into the slowest part of the
  // replay in the last few centimetres, then follow the short rebound.
  // Stretch the approach, keeping the original metre of travel and rebound.
  const remaining = Math.max(0, 1 - t / impact) * 2.32
  const before = remaining * (1 + 0.12 * remaining ** 2)
  const a = Math.max(0, t - impact) / 1.24
  const steep = ['lift', 'clear', 'lob', 'netDrop', 'spin', 'drop', 'defense'].includes(kind)
  const speed = steep ? 0.051 : kind === 'smash' ? 0.12 : 0.087
  const vx = speed * (1 + 0.32 * before)
  const vy = 0.157 + 0.029 * before
  // Pull out of slow motion once the cork has struck the mat.
  const phase = T.MathUtils.clamp(a / 0.63, 0, 1)
  const hop = phase * (0.45 + 0.55 * phase)
  const roll = ease(a, 0.63, 0.95)
  const second = Math.sin(roll * Math.PI)
  const x = spot - vx * before + 0.083 * (hop * (1.16 - 0.16 * hop)) + 0.023 * roll
  const y = radius + vy * before + 0.073 * hop * (1 - hop) + 0.0022 * second
  const z = -0.024 * before - 0.017 * hop - 0.004 * roll
  const incline = Math.atan2(speed * (1 + 0.64 * before), 0.157 + 0.058 * before)
  const tilt = mix(incline, -1.295, ease(a, 0, 0.72)) + 0.064 * second
  const spin = (kind === 'slice' || kind === 'spin' ? 8.6 : 4.7) * (-before + 0.35 * hop)
  return { x, y, z, tilt, spin, descent: vy * before }
}

export function replayStage(stands, service = false) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 16 / 9, 0.025, service ? 9 : 3)
  const grain = makeGrain(),
    bird = buildBird(grain)
  const skirt = new T.Vector3(),
    hit = new T.Vector2(landing, 0)
  const mat = makeMat(grain, bird.position, skirt, hit, stands, service)
  const sky = new T.HemisphereLight(0xeeefff, 0x71a1ad, 1.87)
  const key = new T.DirectionalLight(0xfff4e3, 2.45)
  key.position.set(-0.55, 1, 0.48)
  const rim = new T.DirectionalLight(0xc9dcff, 2.6)
  rim.position.set(0.66, 0.34, -0.88)
  const fill = new T.DirectionalLight(0xeeedff, 0.82)
  fill.position.set(0.56, 0.29, 1)
  scene.add(mat, bird, sky, key, rim, fill)
  return { scene, camera, bird, mat, skirt }
}

export function build(stands) {
  const { scene, camera, bird, mat, skirt } = replayStage(stands)
  const aim = new T.Vector3()
  // The answer only shows in the last centimetres. Both landings share the same
  // camera move, so nothing gives it away earlier.
  function at(t, kind = 'lift', inside = false) {
    const spot = inside ? goodLanding : landing
    const { x, y, z, tilt, spin, descent } = motion(t, kind, spot)
    mat.material.uniforms.hit.value.x = spot
    bird.position.set(x, y, z)
    bird.rotation.set(-0.14, 0, tilt, 'XZY')
    bird.rotateY(spin)
    skirt.set(0, 0.061, 0).applyQuaternion(bird.quaternion).add(bird.position)
    const drop = ease(t, 0, impact + 0.13),
      rise = ease(t, impact + 0.18, verdict + 0.58)
    const end = ease(t, verdict - 0.22, duration)
    const follow = 1 - ease(t, impact - 0.5, impact)
    const tracking = 0.945 * descent + 0.016 * Math.expm1(-descent / 0.018)
    aim.set(
      mix(0.007, 0.012, rise) + (x - spot) * 0.91 * follow,
      mix(0.046, 0.001, rise) + tracking,
      0.003 + z * follow,
    )
    // The lens descends with the cork, then cranes above the first footprint.
    // The spin of the feather skirt never moves that footprint.
    const azimuth = mix(-0.31, 0.22, drop) + 0.26 * rise + 0.045 * end
    const elevation = mix(0.065, 0.405, drop) + 0.59 * rise + 0.08 * end
    const distance =
      (0.296 + 0.55 * descent - 0.134 * rise - 0.012 * end) * Math.max(1, 1.09 / camera.aspect)
    camera.position.setFromSphericalCoords(distance, Math.PI / 2 - elevation, azimuth).add(aim)
    camera.lookAt(aim)
    camera.focus = distance
    mat.material.uniforms.focal.value = distance
    mat.material.uniforms.mark.value = t >= impact ? 1 : 0
  }
  at(0)
  return {
    scene,
    camera,
    at,
    duration,
    fps: 60,
    keys: [0, 0.2, 1, 1.8, 2.68, impact - 0.017, impact, impact + 0.017, 3.37, verdict, 3.93, 4.4],
  }
}
