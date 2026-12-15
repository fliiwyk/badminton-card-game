import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import shuttleUrl from '../assets/render/shuttle.glb?url'
import { position } from './layout'
import type { Face, Side } from './engine'

// The court spans exactly 1,000 by 500 design units. The lens looks straight down.
// Preserve the model's proportions even when the responsive board is compressed.
export function buildArena(host: HTMLDivElement) {
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-500, 500, 250, -250, 0.1, 1800)
  camera.position.z = 1000
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setClearColor(0, 0)
  host.appendChild(renderer.domElement)
  const bird = new T.Group(),
    spin = new T.Group()
  bird.add(spin)
  scene.add(bird)
  const sun = new T.DirectionalLight(0xfff9df, 2.4)
  sun.position.set(-5, 7, 9)
  const rim = new T.DirectionalLight(0x9fe3ff, 2.1)
  rim.position.set(6, 1, -1)
  scene.add(sun, rim, new T.HemisphereLight(0xfff8ff, 0xa9d2fa, 1.8))
  let frame = 0,
    stopped = false,
    instant = false,
    start = 0,
    loft = 1,
    ready = false
  const a = new T.Vector3(),
    b = new T.Vector3()
  function disposeTree(root: T.Object3D) {
    root.traverse((ob) => {
      if (ob instanceof T.Mesh) {
        ob.geometry.dispose()
        for (const m of Array.isArray(ob.material) ? ob.material : [ob.material]) m.dispose()
      }
    })
  }
  const up = new T.Vector3(0, 1, 0),
    direction = new T.Vector3()
  function render(now = performance.now()) {
    if (stopped) return
    cancelAnimationFrame(frame)
    const t = instant ? 1 : Math.max(0, Math.min(1, (now - start) / 650))
    const u = 1 - (1 - t) ** 1.45
    // Height is conveyed by scale and shadow. The projected path stays true to the card.
    const altitude = 4 * u * (1 - u) * loft
    bird.position.lerpVectors(a, b, u)
    bird.position.z = altitude * 120 + 15
    direction.subVectors(a, b).normalize()
    direction.z = (0.5 - u) * 1.28
    direction.lerp(new T.Vector3(b.x < 0 ? 0.69 : -0.69, 0.75, 0.22), Math.max(0, (u - 0.72) / 0.28))
    spin.quaternion.setFromUnitVectors(up, direction.normalize())
    spin.rotateY(u * 5)
    spin.scale.setScalar(25 + altitude * 9)
    host.style.setProperty('--pos-x', bird.position.x / 10 + 50 + '%')
    host.style.setProperty('--pos-y', 50 - bird.position.y / 5 + '%')
    host.style.setProperty('--height', String(altitude))
    renderer.render(scene, camera)
    if (t < 1) frame = requestAnimationFrame(render)
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = host
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    bird.scale.x = (2 * h) / w
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  new GLTFLoader().load(
    shuttleUrl,
    ({ scene: model }) => {
      if (stopped) {
        disposeTree(model)
        return
      }
      spin.add(model)
      ready = true
      host.classList.add('loaded')
      render()
    },
    undefined,
    () => host.classList.add('flat'),
  )
  return {
    shoot(face: Face, receiver: Side, reduce: boolean) {
      const from = position(face.from ?? 'midLeft', receiver === 0 ? 1 : 0)
      const to = position(face.to ?? 'midRight', receiver)
      a.set((from.x - 0.5) * 1000, (0.5 - from.y) * 500, 0)
      b.set((to.x - 0.5) * 1000, (0.5 - to.y) * 500, 0)
      instant = reduce
      loft = ['long_serv', 'lift', 'lob', 'clear', 'defense'].includes(face.move) ? 1.05 : 0.45
      start = performance.now()
      render()
    },
    destroy() {
      stopped = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      if (ready) host.classList.remove('loaded')
      disposeTree(scene)
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
