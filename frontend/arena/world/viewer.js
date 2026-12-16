import {
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  OrthographicCamera,
  PCFSoftShadowMap,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { direction, closerAngle, rad, stops } from './stops'
import { globe } from './earth'
import { cities, cityRadius } from './cities'

const clamp = (x, a, b) => Math.max(a, Math.min(x, b))
const ease = (t) => t * t * (3 - 2 * t)
export function viewer(box, pins, reduce, arrived) {
  const canvas = box.querySelector('canvas')
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 80)
  const scene = new Scene()
  const { world, route } = globe()
  // Keep only the selected diorama on the GPU. Its geometry is shared by
  // every instance of the same shape, including roofs and window frames.
  let town, city
  function release(group) {
    const materials = new Set()
    group.traverse((m) => {
      m.geometry?.dispose()
      if (m.material) materials.add(m.material)
      if (m.isInstancedMesh) m.dispose()
    })
    for (const material of materials) {
      material.map?.dispose()
      material.dispose()
    }
  }
  const sun = new DirectionalLight(0xfff2d9, 2.4)
  sun.position.set(-5.4, 9, 5.1)
  Object.assign(sun.shadow.camera, { top: 6, bottom: -6, left: -6, right: 6, near: 0.1, far: 28 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.018
  sun.shadow.bias = -0.0003
  sun.shadow.mapSize.set(1024, 1024)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.type = PCFSoftShadowMap
  const sky = new HemisphereLight(0xe4f8ff, 0xd1bbff, 1.67)
  const rim = new DirectionalLight(0xbde3ff, 1.04)
  rim.position.set(1, 2, -4)
  scene.add(world, sun, sky, rim, new AmbientLight(0xffffff, 0.25))
  const anchor = stops.map((s) => new Vector3(...direction(s.lon, s.lat)).multiplyScalar(1.055))
  const v = new Vector3()
  let selected = 0,
    local = false,
    w = 0,
    h = 0,
    raf = 0,
    from = null,
    disposed = false
  let yaw = -12,
    pitch = 17,
    zoom = 1,
    drag,
    second

  function paint() {
    if (!w || !h || disposed) return
    const radius = local ? cityRadius : 1.13
    const width = Math.max(1, w / h)
    const height = Math.max(1, h / w)
    const scale = radius / zoom
    const ox = 0,
      oy = local ? city.lift : 0
    Object.assign(camera, {
      left: ox - width * scale,
      right: ox + width * scale,
      top: height * scale + oy,
      bottom: -height * scale + oy,
    })
    camera.updateProjectionMatrix()
    if (local) {
      // Orbit the camera, keeping the afternoon shadow map fixed to the town.
      const a = yaw * rad,
        b = pitch * rad
      camera.position.set(19 * Math.sin(a) * Math.cos(b), 19 * Math.sin(b), 19 * Math.cos(a) * Math.cos(b))
      camera.lookAt(0, 0, 0)
    } else {
      camera.position.set(0, 0, 8)
      camera.lookAt(0, 0, 0)
      world.rotation.set(pitch * rad, -yaw * rad, 0, 'XYZ')
    }
    camera.updateMatrixWorld()
    world.updateMatrixWorld()
    if (!local) {
      const positions = anchor.map((p) => {
        v.copy(p).applyMatrix4(world.matrixWorld)
        const front = v.z > 0.03
        v.project(camera)
        return { x: ((1 + v.x) * w) / 2, y: ((1 - v.y) * h) / 2, front }
      })
      const shown = []
      for (const i of [selected, ...stops.map((_, j) => j).filter((j) => j !== selected)]) {
        const pin = pins[i],
          pos = positions[i]
        const show =
          pos.front &&
          pos.y > 18 &&
          pos.x > 19 &&
          pos.x < w - 19 &&
          pos.y < h - 6 &&
          !shown.some((other) => Math.hypot(pos.x - other.x, pos.y - other.y) < 39)
        pin.hidden = !show
        if (show) {
          shown.push(pos)
          pin.style.transform = 'translate3d(' + pos.x + 'px,' + pos.y + 'px,0) translate(-50%,-100%)'
          pin.classList.toggle('below', pos.y < 98)
          pin.style.setProperty('--pin-offset', clamp(pos.x, 75, w - 75) - pos.x + 'px')
        }
      }
    }
    renderer.render(scene, camera)
  }
  function resize() {
    w = box.clientWidth
    h = box.clientHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 660 ? 1.55 : 1.75))
    renderer.setSize(w, h, false)
    paint()
  }
  function animate(now) {
    raf = 0
    if (!from || disposed) return
    const t = Math.min(1, (now - from.start) / from.duration),
      f = ease(Math.max(0, t))
    yaw = from.a + (from.yaw - from.a) * f
    pitch = from.b + (from.pitch - from.b) * f
    zoom = from.c + (from.zoom - from.c) * f - Math.sin(Math.PI * t) * from.dip
    paint()
    if (t < 1) raf = requestAnimationFrame(animate)
    else stop()
  }
  function stop() {
    cancelAnimationFrame(raf)
    raf = 0
    // Grabbing the model or zooming also finishes the camera approach.
    if (from && local && !disposed) arrived(selected)
    from = null
  }
  function focus(index, townView = false, instant = false) {
    stop()
    const changed = local !== townView || (townView && selected !== index)
    local = townView
    selected = index
    world.visible = !local
    const next = local ? cities[stops[index].slug] : null
    if (city !== next) {
      if (town) {
        scene.remove(town)
        release(town)
      }
      city = next
      town = city?.build()
      if (town) scene.add(town)
    }
    renderer.shadowMap.needsUpdate = local
    sun.castShadow = local
    sky.intensity = local ? 1.5 : 1.9
    sun.intensity = local ? 2.36 : 2.08
    if (local) for (const pin of pins) pin.hidden = true
    route.forEach((line, i) => {
      line.material.color.setHex(i === index - 1 || i === index ? 0xffce56 : 0xffffff)
      line.material.transparent = true
      line.material.opacity = i === index - 1 || i === index ? 1 : 0.52
    })
    const a = local ? city.yaw : stops[index].angle,
      b = local ? city.pitch : stops[index].elevation
    if (changed) {
      yaw = a - 28
      pitch = b + 10
      zoom = 0.72
    }
    from = {
      start: performance.now(),
      duration: changed ? 830 : 870,
      a: yaw,
      b: pitch,
      c: zoom,
      yaw: closerAngle(yaw, a),
      pitch: b,
      zoom: 1,
      dip: !changed && Math.abs(closerAngle(yaw, a) - yaw) > 50 ? 0.15 : 0,
    }
    animate(from.start + (reduce || instant ? from.duration : 0))
  }
  function changeZoom(n) {
    stop()
    zoom = clamp(zoom * n, 0.72, local ? 1.65 : 2.15)
    paint()
  }
  function down(e) {
    if (e.button !== 0) return
    stop()
    canvas.setPointerCapture(e.pointerId)
    const point = { x: e.clientX, y: e.clientY, id: e.pointerId }
    if (!drag) drag = point
    else second = point
    canvas.classList.add('grabbing')
  }
  function move(e) {
    if (!drag) return
    const p = drag.id === e.pointerId ? drag : second?.id === e.pointerId ? second : null
    if (!p) return
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y
    const distance = () => Math.hypot(drag.x - second.x, drag.y - second.y)
    const before = second ? distance() : 0
    p.x = e.clientX
    p.y = e.clientY
    if (second && before > 0) zoom = clamp((zoom * distance()) / before, 0.72, local ? 1.65 : 2.15)
    else {
      const speed = 148 / (Math.min(w, h) * zoom)
      yaw -= dx * speed
      pitch = clamp(pitch + dy * speed, local ? 12 : -76, local ? 68 : 76)
    }
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0
        paint()
      })
  }
  function up(e) {
    if (drag?.id === e.pointerId) {
      drag = second
      second = null
    } else if (second?.id === e.pointerId) second = null
    if (!drag) canvas.classList.remove('grabbing')
  }
  canvas.onpointerdown = down
  canvas.onpointermove = move
  canvas.onpointerup = canvas.onlostpointercapture = canvas.onpointercancel = up
  canvas.onwheel = (e) => {
    e.preventDefault()
    changeZoom(Math.exp(-clamp(e.deltaY, -150, 150) * 0.0015))
  }
  canvas.onkeydown = (e) => {
    if (e.key === '+' || e.key === '-') return changeZoom(e.key === '+' ? 1.2 : 1 / 1.2)
    if (!e.key.startsWith('Arrow')) return
    e.preventDefault()
    stop()
    yaw += e.key === 'ArrowRight' ? 14 : e.key === 'ArrowLeft' ? -14 : 0
    pitch = clamp(
      pitch + (e.key === 'ArrowUp' ? 10 : e.key === 'ArrowDown' ? -10 : 0),
      local ? 12 : -76,
      local ? 68 : 76,
    )
    paint()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(box)
  return {
    focus,
    changeZoom,
    dispose() {
      disposed = true
      stop()
      observer.disconnect()
      release(scene)
      sun.shadow.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
