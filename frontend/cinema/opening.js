import * as T from 'three'
import { buildBird } from '../arena/review-bird'
import { desktop, stadium, mesh } from './scenery'
import { lens } from './lens'
import { library, insignia } from './print'

const { sin, cos, PI } = Math
const { lerp: mix, smoothstep: ease } = T.MathUtils
const rad = PI / 180
const out = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(x, 1)), 3)
const curve = (t, a, b) => out((t - a) / (b - a))

// Metres, Z up at the desk. Closed-form poses for every frame including
// the turn through the edge and the framing change for the dedication.
export async function build(canvas, gift, base) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  })
  renderer.setSize(canvas.width, canvas.height, false)
  renderer.shadowMap.enabled = gift
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(33, 16 / 9, 0.002, 2.4)
  const hall = stadium()
  scene.background = hall
  hall.wrapS = hall.wrapT = T.ClampToEdgeWrapping
  const soft = new T.HemisphereLight(0xfffbff, 0xa182ef, 1.56)
  const key = new T.DirectionalLight('#fff0d6', 2.24)
  key.position.set(-0.101, 0.091, 0.18)
  key.castShadow = gift
  Object.assign(key.shadow.camera, {
    left: -0.151,
    right: 0.151,
    bottom: -0.151,
    top: 0.151,
    near: 0.01,
    far: 0.52,
  })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.bias = -0.00009
  key.shadow.normalBias = 0.000041
  key.shadow.radius = 3
  const rim = new T.DirectionalLight(0xa185ff, 2.65)
  rim.position.set(0.13, -0.04, -0.075)
  const edge = new T.DirectionalLight(0xbdeeff, 1.25)
  edge.position.set(-0.12, 0.03, -0.034)
  scene.add(key, soft, rim, edge)
  const loader = new T.TextureLoader()
  const names = ['face-12', 'face-2', 'face-15', 'face-51', 'newBack']
  if (gift) names.push('print14', 'print1', 'print11', 'print24', 'print19')
  const maps = {}
  await Promise.all(
    names.map(async (id) => {
      const map = await loader.loadAsync(base + id + (id.startsWith('print') ? '-000.jpg' : '.png'))
      map.colorSpace = T.SRGBColorSpace
      map.anisotropy = 8
      maps[id] = map
    }),
  )
  const project = lens(renderer, camera, hall)
  let focus, width, fade, desk
  const clock = { value: 0 },
    gleam = { value: 0 }
  const card = library(maps, clock)
  const {
    group: logo,
    parts: [top, baseWord, badge],
  } = insignia(scene, gleam)
  const stage = new T.Group()
  scene.add(stage)
  const pieces = (
    gift
      ? ['newBack', 'face-2', 'face-12', 'face-15', 'newBack']
      : ['face-12', 'newBack', 'newBack', 'newBack', 'face-2']
  ).map((id, i) => card(stage, gift && i === 2 ? 'print14' : id, gift && i === 2 ? id : 'newBack'))
  const room = new T.Group()
  if (gift) {
    scene.add(room)
    room.add(desktop())
    const sides = [
      ['print1', -0.091, -0.021, 0.001, 0.222],
      ['print11', 0.082, 0.041, 0.001, -0.32],
      ['print24', 0.118, 0.015, 0.00187, -0.126],
      ['print19', -0.072, -0.068, 0.002, 0.435],
    ]
    for (const [id, x, y, z, theta] of sides) {
      const c = card(room, id)
      c.position.set(x, y, z)
      c.rotation.z = theta
    }
    for (let j = 0; j < 20; j++) {
      const c = card(room, j === 19 ? 'print1' : 'print19')
      c.position.set(-0.012 + 0.00016 * sin(j * 77), 0.103 + 0.00024 * cos(j * 3), 0.00044 + 0.000763 * j)
      c.rotation.z = 0.257 + sin(j * 3) * 0.008
    }
  }
  const shuttle = buildBird(null)
  const flight = new T.Group()
  if (!gift) {
    scene.add(flight)
    flight.add(shuttle)
    shuttle.position.y = -0.028
  }
  // A band of light in the upper part of the strings. The camera crosses
  // the tape just before the foreground card covers the lens.
  const net = new T.Group()
  if (!gift) {
    scene.add(net)
    const string = new T.MeshStandardMaterial({ color: '#8474b8', roughness: 0.65 })
    const tape = new T.MeshStandardMaterial({ color: '#dddbff', roughness: 0.53 })
    const grid = new T.BoxGeometry(0.00034, 0.089, 0.00034)
    for (let i = -41; i <= 41; i++) mesh(net, grid, string, 0.006 * i, -0.044, 0)
    for (let i = 0; i < 14; i++)
      mesh(net, new T.BoxGeometry(0.492, 0.00031, 0.00031), string, 0, -0.006 * i, 0)
    mesh(net, new T.BoxGeometry(0.491, 0.005, 0.0015), tape)
  }
  function centerCamera(y, z, d, a, spin = 0) {
    camera.position.set(0, y - sin(a) * d, z + cos(a) * d)
    camera.rotation.set(a, 0, spin, 'XYZ')
  }
  function lettering(t, enter) {
    const u = curve(t, enter, enter + 0.737),
      v = curve(t, enter + 0.104, enter + 0.84)
    top.position.set((1 - u) * -0.267, (1 - u) * 0.047, 0)
    baseWord.position.set((1 - v) * 0.246, (1 - v) * -0.042, 0.001)
    top.rotation.x = -1.52 * (1 - u)
    baseWord.rotation.x = 1.55 * (1 - v)
    const z = curve(t, enter + 0.385, enter + 0.924)
    badge.position.set((1 - z) * 0.063, (1 - z) * 0.086, (1 - z) * 0.053)
    badge.rotation.z = (1 - z) * 1.153
    badge.scale.set(z, -z, z)
    badge.visible = z > 0
    gleam.value = t - enter - 0.51
  }
  function giftPose(t) {
    const lift = ease(t, 2.33, 4.49),
      depart = ease(t, 3.54, 4.922)
    const glide = ease(t, 0, 3.32),
      turn = ease(t, 3.845, 5.51),
      open = ease(t, 5.49, 7.53),
      note = ease(t, 8.35, 10.06)
    const angle = 0.914 - 0.589 * glide - 0.325 * lift
    const near = 0.123 + 0.116 * glide + 0.019 * lift
    const z = 0.000456 + 0.0861 * lift
    const distance = near - 0.056 * lift + 0.113 * open + 0.042 * note + 0.008 * ease(t, 10, 16)
    centerCamera(0.002 * (1 - glide), z, distance, angle, 0.229 * (1 - glide) - 0.059 * (1 - lift))
    room.visible = depart < 1
    focus = distance
    width = (0.046 - 0.027 * glide + 0.029 * depart) * (1 - open) + 0.009 * open
    fade = depart * (1 - ease(t, 4.96, 5.55))
    desk = 1 - depart
    room.position.z = -0.107 * depart
    key.color.setRGB(1, 0.741 + 0.219 * depart, 0.514 + 0.486 * depart)
    key.intensity = 2.57 - 0.67 * depart
    soft.intensity = 0.93 + 1.116 * depart
    rim.intensity = 0.85 + 1.78 * depart
    const cardZ = z - 0.000456
    stage.position.set(0.085 * note, -0.014 * open - 0.004 * note, cardZ)
    stage.scale.setScalar(1 - 0.237 * note)
    const hero = pieces[2]
    hero.position.set(0, 0.0014 * sin(t * 2) * lift, 0.000456 + 0.006 * open)
    hero.rotation.set(
      -0.065 * lift + 0.108 * sin(t * 1.696) * lift,
      PI * turn + 0.348 * lift * (1 - turn) + 0.081 * sin(t * 1.74) * turn,
      -0.232 + 0.318 * lift - 0.112 * turn + 0.056 * open,
      'ZXY',
    )
    for (const [i, c] of pieces.entries()) {
      if (i === 2) continue
      const j = i - 2,
        k = Math.abs(j),
        s = Math.sign(j)
      const a = 5.46 + 0.158 * k + (s > 0 ? 0.088 : 0)
      const p = curve(t, a, a + 1.594)
      c.visible = t > a
      c.position.set(j * 0.042 * p, -0.0068 * k * k * p + 0.013 * sin(PI * p), -0.014 * k - 0.041 * (1 - p))
      c.rotation.set(
        -0.122 - 0.111 * (1 - p),
        -s * 0.24 * p - PI * 2 * s * (1 - p),
        -j * 0.229 * p - s * 0.35 * (1 - p),
        'ZXY',
      )
    }
    const show = curve(t, 6.53, 7.827)
    logo.visible = show > 0
    logo.scale.setScalar(0.749 * show + 0.136 * note)
    logo.position.set(0.087 * note, 0.047 + 0.009 * show - 0.009 * note + 0.0018 * sin(1.7 * t), 0.091)
    logo.rotation.y = 0.087 * cos(1.66 * t)
    lettering(t, 6.52)
  }
  function gamePose(t) {
    const intro = ease(t, 0, 1.63),
      end = ease(t, 1.94, 4.88)
    centerCamera(0, 0, 0.243 + 0.067 * intro + 0.043 * end, 0, 0.178 * (1 - intro))
    const shift = ease(t, 1.05, 1.72)
    flight.visible = t < 1.676
    const fly = ease(t, -0.11, 1.656)
    flight.position.set(
      -0.186 + 0.164 * curve(t, -0.078, 0.564) + 0.041 * intro + 0.213 * shift,
      0.004 - 0.012 * fly + 0.009 * sin(PI * fly),
      0.001 + 0.085 * fly + 0.086 * shift,
    )
    flight.rotation.set(
      0.16 + 0.397 * sin(PI * intro),
      0.678 * sin(PI * intro) + 0.091,
      1.569 + 0.355 * intro,
      'ZYX',
    )
    shuttle.rotation.y = -5.547 * t
    net.position.set(-0.084 * intro, -0.042 + 0.016 * intro, -0.096 + 0.155 * intro)
    net.rotation.set(-0.14, -0.459 + 0.336 * intro, 0.062 - 0.136 * intro)
    net.visible = t < 1.65
    const master = pieces[2]
    master.visible = t > 1.085 && t < 2.343
    const p = ease(t, 1.09, 2.338)
    master.position.set(0.344 - 0.732 * p, 0.031 - 0.078 * p, 0.229 - 0.043 * p)
    master.rotation.set(0.093, 1.196 - 2.456 * p, -0.415 + 0.578 * p)
    master.scale.setScalar(2.136)
    for (const [i, c] of pieces.entries()) {
      if (i === 2) continue
      const j = i - 2,
        s = Math.sign(j),
        k = Math.abs(j),
        a = 1.568 + (2 - k) * 0.214 + (j > 0 ? 0.066 : 0)
      const p = curve(t, a, a + 0.821)
      c.visible = t > a
      const offset = 0.093 + 0.46 * t + i
      c.position.set(
        s * (0.081 + 0.083 * p + 0.024 * (k - 1) + 0.003 * cos(offset)),
        -0.019 + 0.038 * (k - 1) + 0.002 * sin(offset * 1.4) - 0.046 * (1 - p),
        -0.044 - 0.043 * (k - 1) - 0.034 * (1 - p),
      )
      c.rotation.set(
        -0.159,
        0.229 * s + PI * 2 * (1 - p) * s,
        -s * (0.316 + 0.358 * (k - 1) + 0.7 * (1 - p)) + 0.028 * cos(offset),
        'ZXY',
      )
      c.scale.setScalar(1.09 + 0.045 * k)
    }
    logo.visible = t > 1.77
    const arrive = curve(t, 1.78, 2.709)
    logo.position.set(0, 0, 0.047 + 0.013 * (1 - arrive))
    logo.scale.setScalar(1.052 + 0.079 * (1 - arrive) + 0.023 * end)
    logo.rotation.set(0.12 * (1 - arrive), -0.36 * (1 - arrive) + 0.082 * (end - 0.5), -0.046 * (1 - arrive))
    lettering(t, 1.781)
    const wipe = ease(t, 1.32, 1.73) - ease(t, 1.769, 2.088)
    focus = mix(
      mix(camera.position.z - flight.position.z, camera.position.z - 0.047, ease(t, 1.245, 1.579)),
      camera.position.z - master.position.z,
      wipe,
    )
    width = 0.019 - 0.008 * ease(t, 1.25, 1.83)
    fade = 0
    desk = 0
  }
  const shade = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: { time: clock, privateEdition: { value: gift ? 1 : 0 } },
      vertexShader: 'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 coord;uniform float time;uniform int privateEdition;
    void main(){
      vec2 p=coord-.5;
      float v=.56*smoothstep(.292,.779,length(p));
      float note=privateEdition==1?smoothstep(8.35,10.06,time):0.;
      float shadow=.8*(1.-smoothstep(.225,.624,coord.x))*note;
      gl_FragColor=vec4(.019,.011,.078,max(v,shadow));
    }`,
    }),
  )
  shade.frustumCulled = false
  shade.renderOrder = 10
  scene.add(shade)
  return function at(t) {
    clock.value = t
    hall.repeat.set(0.91, 0.91)
    hall.offset.set(0.045 + 0.036 * sin(0.75 * t), 0.041 + 0.024 * cos(t * 0.54))
    if (gift) giftPose(t)
    else gamePose(t)
    project(scene, focus, width, fade, desk)
  }
}
