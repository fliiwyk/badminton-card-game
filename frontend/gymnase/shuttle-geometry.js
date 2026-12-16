import { Group, Mesh } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// The cork, feathers and threads all rotate as one rigid object. Keep the
// original normals and materials but submit each material only once.
export function batchShuttle(root) {
  const groups = new Map()
  root.updateMatrixWorld(true)
  root.traverse((part) => {
    if (!part.isMesh) return
    if (!groups.has(part.material)) groups.set(part.material, [])
    groups.get(part.material).push(part.geometry.clone().applyMatrix4(part.matrixWorld))
  })
  const model = new Group()
  for (const [material, parts] of groups) {
    const geometry = parts.length === 1 ? parts[0] : mergeGeometries(parts)
    if (!geometry) return root
    model.add(new Mesh(geometry, material))
  }
  return model
}
