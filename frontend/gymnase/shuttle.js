// Orthographic view of the existing Blender model. The same court coordinates
// also drive the fallback and the projected shadow, including on resize.
import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { batchShuttle } from './shuttle-geometry'
export function createShuttle(host, fallback, board, repaint, shuttleUrl) {
  let renderer, model
  let lastAngle, lastSpin, lastTip, lastWidth
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 100)
  camera.position.z = 12
  const light = new T.DirectionalLight(0xfff8ec, 2.7)
  light.position.set(-3, 6, 9)
  scene.add(light, new T.HemisphereLight(0xffffff, 0xacc7ce, 2.2))
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    renderer.setSize(196, 196, false)
    renderer.setClearColor(0, 0)
    host.append(renderer.domElement)
    renderer.domElement.addEventListener('webglcontextlost', () => {
      model = null
      fallback.style.display = ''
      host.hidden = true
      repaint()
    })
    new GLTFLoader().load(
      shuttleUrl,
      (loaded) => {
        model = batchShuttle(loaded.scene)
        scene.add(model)
        fallback.style.display = 'none'
        repaint()
      },
      undefined,
      () => {
        host.hidden = true
      },
    )
  } catch {
    host.hidden = true
  }
  return (x, y, angle, z, spin, tip, projection) => {
    const size = 1 + z * 0.28
    if (!model) {
      fallback.setAttribute(
        'transform',
        `translate(${x} ${y}) rotate(${90 + (angle * 180) / Math.PI}) scale(${size} ${size / Math.hypot(1, tip * 0.67)})`,
      )
      return
    }
    const mat = projection ?? board.getScreenCTM()
    const px = mat.a * x + mat.e,
      py = mat.d * y + mat.f
    const width = 83 * mat.a
    if (width !== lastWidth) {
      lastWidth = width
      host.style.width = host.style.height = width + 'px'
    }
    const offset = (width * size) / 2
    host.style.transform = `translate3d(${px - offset}px,${py - offset}px,0) scale(${size})`
    // Hover previews and viewport changes only need the existing canvas.
    if (angle === lastAngle && spin === lastSpin && tip === lastTip) return
    lastAngle = angle
    lastSpin = spin
    lastTip = tip
    // Roll about the long axis before aiming the cork. This avoids an
    // unstable half-turn when the skirt is nearly opposite the up vector.
    model.rotation.set(Math.atan(tip), spin, Math.PI / 2 - angle, 'ZXY')
    renderer.render(scene, camera)
  }
}
