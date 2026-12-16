import {
  BoxGeometry,
  CylinderGeometry,
  Color,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  Vector3,
  BufferGeometry,
  Float32BufferAttribute,
} from 'three'

// One instanced draw per shape, even in the town's busiest street.
// For a landmark, transform the local metre grid into its tangent plane.
export function workshop() {
  const root = new Group(),
    items = new Map()
  const basis = new Object3D(),
    part = new Object3D()
  const up = new Vector3(0, 1, 0)
  function frame(x = 0, y = 0, z = 0, turn = 0, normal = up, k = 1) {
    basis.position.set(x, y, z)
    basis.quaternion.setFromUnitVectors(up, normal)
    basis.rotateY(turn)
    basis.scale.setScalar(k)
    basis.updateMatrix()
  }
  function put(type, color, x, y, z, w, h, d, turn = 0, tilt = 0, roll = 0) {
    part.position.set(x, y, z)
    part.rotation.set(tilt, turn, roll, 'YXZ')
    part.scale.set(w, h, d)
    part.updateMatrix()
    if (!items.has(type)) items.set(type, [])
    items.get(type).push([part.matrix.clone().premultiply(basis.matrix), new Color(color)])
  }
  function roof() {
    const p = [
      [-0.5, -0.5, 0.5],
      [0.5, -0.5, 0.5],
      [0, 0.5, 0.5],
      [-0.5, -0.5, -0.5],
      [0.5, -0.5, -0.5],
      [0, 0.5, -0.5],
    ]
    const geo = new BufferGeometry()
    const order = [0, 1, 2, 3, 5, 4, 0, 2, 5, 5, 3, 0, 2, 1, 4, 4, 5, 2, 0, 3, 4, 4, 1, 0]
    geo.setAttribute(
      'position',
      new Float32BufferAttribute(
        order.flatMap((i) => p[i]),
        3,
      ),
    )
    geo.computeVertexNormals()
    return geo
  }
  const shapes = {
    block: () => new BoxGeometry(),
    roof,
    leaf: () => new IcosahedronGeometry(0.5, 0),
    round: () => new IcosahedronGeometry(0.5, 1),
    rock: () => new CylinderGeometry(0.06, 0.5, 1, 6),
    pine: () => new CylinderGeometry(0, 0.5, 1, 8),
    bell: () => new CylinderGeometry(0.5, 0.5, 1, 8),
    disc: () => new CylinderGeometry(0.5, 0.5, 1, 48),
    hip: () => new CylinderGeometry(0.41, Math.SQRT1_2, 1, 4, 1, false, Math.PI / 4),
    spire: () => new CylinderGeometry(0, Math.SQRT1_2, 1, 4, 1, false, Math.PI / 4),
    cone: () => new CylinderGeometry(0.28, 0.5, 1, 12),
    drum: () => new CylinderGeometry(0.5, 0.5, 1, 16),
  }
  function finish() {
    const material = new MeshStandardMaterial({ roughness: 0.81, metalness: 0 })
    for (const [type, instances] of items) {
      const geometry = typeof type === 'string' ? shapes[type]() : type
      const mesh = new InstancedMesh(geometry, material, instances.length)
      mesh.castShadow = mesh.receiveShadow = true
      instances.forEach(([matrix, color], i) => {
        mesh.setMatrixAt(i, matrix)
        mesh.setColorAt(i, color)
      })
      root.add(mesh)
    }
    items.clear()
    return root
  }
  return { put, finish, frame }
}
export function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
