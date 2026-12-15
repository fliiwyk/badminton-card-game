import * as T from 'three'
import { buildBird } from './review-bird.js'
import { makeGrain, makeMat } from './review-mat.js'

const { lerp: mix, smoothstep: ease } = T.MathUtils
export const duration = 3.05
export const impact = 1.15
export const verdict = 1.94
export const radius = 0.013
export const landing = 0.017

// A macro reconstruction of the card decision, not a second scoring system.
// Centre of the hemisphere, in metres. After the first touch the cork rebounds
// and the skirt pitches forward. Shorter shots descend more vertically.
export function motion(t, kind) {
  const a = t - impact,
    before = Math.max(0, -a)
  const steep = ['lift', 'clear', 'lob', 'netDrop', 'drop', 'defense'].includes(kind)
  const speed = steep ? 0.051 : kind === 'smash' ? 0.12 : 0.087
  const vx = speed * (1 + 0.32 * before)
  const vy = 0.157 + 0.029 * before
  // Pull out of slow motion once the cork has struck the mat.
  const phase = T.MathUtils.clamp(a / 0.63, 0, 1)
  const hop = phase * (0.45 + 0.55 * phase)
  const roll = ease(a, 0.63, 0.95)
  const second = Math.sin(roll * Math.PI)
  const x = landing - vx * before + 0.083 * (hop * (1.16 - 0.16 * hop)) + 0.023 * roll
  const y = radius + vy * before + 0.073 * hop * (1 - hop) + 0.0022 * second
  const z = -0.024 * before - 0.017 * hop - 0.004 * roll
  const incline = Math.atan2(speed * (1 + 0.66 * before), 0.157 + 0.058 * before)
  const tilt = mix(incline, -1.295, ease(a, 0, 0.72)) + 0.064 * second
  const spin = (kind === 'slice' ? 8.6 : 4.7) * (Math.min(a, 0) + 0.35 * hop)
  return { x, y, z, tilt, spin, descent: vy * before }
}

export function build(stands) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 16 / 9, 0.025, 3)
  const grain = makeGrain(),
    bird = buildBird(grain)
  const skirt = new T.Vector3(),
    hit = new T.Vector2(landing, 0)
  const mat = makeMat(grain, bird.position, skirt, hit, stands)
  const sky = new T.HemisphereLight(0xeeefff, 0x71a1ad, 1.87)
  const key = new T.DirectionalLight(0xfff4e3, 2.45)
  key.position.set(-0.55, 1, 0.48)
  const rim = new T.DirectionalLight(0xc9dcff, 2.6)
  rim.position.set(0.66, 0.34, -0.88)
  const fill = new T.DirectionalLight(0xeeedff, 0.82)
  fill.position.set(0.56, 0.29, 1)
  scene.add(mat, bird, sky, key, rim, fill)
  const aim = new T.Vector3()
  function at(t, kind = 'lift') {
    const { x, y, z, tilt, spin, descent } = motion(t, kind)
    bird.position.set(x, y, z)
    bird.rotation.set(-0.14, 0, tilt, 'XZY')
    bird.rotateY(spin)
    skirt.set(0, 0.061, 0).applyQuaternion(bird.quaternion).add(bird.position)
    const drop = ease(t, 0, impact + 0.13),
      rise = ease(t, impact + 0.32, 2.29)
    const end = ease(t, 1.68, duration)
    const follow = 1 - ease(t, 0.1, impact)
    const tracking = 0.91 * descent + 0.016 * Math.expm1(-descent / 0.018)
    aim.set(
      mix(0.007, 0.012, rise) + (x - 0.015) * 0.6 * follow,
      mix(0.042, 0.001, rise) + tracking + 0.004 * ease(t, 0.28, 0.8) * (1 - ease(t, 1.32, 1.65)),
      0.003 + z * follow,
    )
    // The lens descends with the cork, then cranes above the first footprint.
    // The spin of the feather skirt never moves that footprint.
    const azimuth = mix(-0.31, 0.22, drop) + 0.26 * rise + 0.045 * end
    const elevation = mix(0.065, 0.405, drop) + 0.59 * rise + 0.08 * end
    const distance =
      (mix(0.465, 0.296, drop) - 0.134 * rise - 0.012 * end) * Math.max(1, 1.05 / camera.aspect)
    camera.position.setFromSphericalCoords(distance, Math.PI / 2 - elevation, azimuth).add(aim)
    camera.lookAt(aim)
    camera.focus = distance
    mat.material.uniforms.focal.value = distance
    mat.material.uniforms.mark.value = ease(t, impact + 0.045, impact + 0.255)
  }
  at(0)
  return {
    scene,
    camera,
    at,
    duration,
    fps: 60,
    keys: [0, 0.36, 0.91, impact - 0.017, impact, impact + 0.017, 1.4, 1.78, verdict, 2.49, 3],
  }
}
