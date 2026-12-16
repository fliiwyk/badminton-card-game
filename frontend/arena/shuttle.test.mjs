import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { Box3, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { batchShuttle } from '../gymnase/shuttle-geometry.js'

test('Le volant conserve sa géométrie et ne demande qu’un dessin par matière', async () => {
  const data = await readFile(new URL('../src/assets/render/shuttle.glb', import.meta.url))
  const { scene } = await new GLTFLoader().parseAsync(new Uint8Array(data).buffer, '')
  const result = batchShuttle(scene)
  function counts(root) {
    const sizes = new Map()
    root.traverse((part) => {
      if (part.isMesh) sizes.set(part.material, (sizes.get(part.material) ?? 0) + part.geometry.index.count)
    })
    return sizes
  }
  assert.deepEqual(counts(result), counts(scene))
  assert.equal(result.children.length, counts(scene).size)
  assert.ok(result.children.length < scene.children.length)
  assert.deepEqual(new Box3().setFromObject(result, true), new Box3().setFromObject(scene, true))
})

test('Le volant Nacre reste compact, à seize plumes et six matières au maximum', async () => {
  const data = await readFile(new URL('./media/shuttle-nacre.glb', import.meta.url))
  assert.ok(data.length < 128 * 1024)
  const { scene } = await new GLTFLoader().parseAsync(new Uint8Array(data).buffer, '')
  assert.equal(scene.children.filter((mesh) => mesh.name.startsWith('Plume')).length, 16)
  const model = batchShuttle(scene)
  assert.ok(model.children.length <= 6)
  const size = new Box3().setFromObject(model, true).getSize(new Vector3())
  assert.ok(size.x / size.y > 0.75 && size.x / size.y < 0.9)
  assert.ok(Math.abs(size.x - size.z) < 0.001)
})
