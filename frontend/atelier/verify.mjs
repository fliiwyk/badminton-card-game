import { readFileSync, readdirSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { memoryRooms } from './memory.mjs'
import worker from '../arena/hosted/dist/server/index.js'

const base = new URL('../arena/', import.meta.url)
const read = (file) => readFileSync(new URL(file, base), 'utf8')
const hosted = 'hosted/dist/client/'
const offline = read('dist/index.html')
const publicPage = read(hosted + 'index.html')
for (const page of [offline, publicPage]) {
  assert.match(page, /data-atelier/)
  assert.match(page, /Version de test/)
}
const files = readdirSync(new URL(hosted, base), { recursive: true })
for (const file of files) assert.doesNotMatch(file, /cadeau|keepsake|dedicace|\.env|\.sqlite/i)
for (const text of [
  offline, publicPage, read('hosted/dist/server/index.js'),
  ...files.filter((f) => /\.(js|css)$/.test(f)).map((f) => read(hosted + f)),
]) {
  assert.doesNotMatch(text, /badmintoncard-arena\.|id=["']keepsake["']|Pour Papa|cadeau\.mp4/i)
}
assert.doesNotMatch(offline, /<(?:script|img)\b[^>]*\bsrc=["'](?!data:)/i)

// The installed game needs every file of the build, and only the web version installs.
const kept = JSON.parse(read(hosted + 'sw.js').match(/= (\{"version".*\})/)[1])
const built = files.map((file) => file.replaceAll('\\', '/')).filter((file) => /^assets\/./.test(file))
assert.deepEqual(kept.files.sort(), built.sort())
assert.ok(publicPage.includes(kept.entry))
for (const { src } of JSON.parse(read(hosted + 'app.webmanifest')).icons) assert.ok(built.includes(src.slice(2)))
assert.match(publicPage, /rel="manifest"/)
assert.doesNotMatch(offline, /rel="manifest"|serviceWorker/)

// Exercise the compiled worker without ever opening a connection to a hosted match.
const a = memoryRooms()
const b = memoryRooms()
async function post(rooms, op, args = {}) {
  const request = new Request('https://atelier.invalid/api/duel', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ protocol: 3, op, ...args }),
  })
  const response = await worker.fetch(request, { DB: rooms.binding })
  const data = await response.json()
  assert.equal(response.status, 200, data.error)
  return data
}
try {
  assert.equal(await (await worker.fetch(new Request('https://atelier.invalid/'), {})).text(), publicPage)
  const env = { ATELIER_SOURCE: 'a'.repeat(40) }
  const home = await worker.fetch(new Request('https://atelier.invalid/'), env)
  assert.equal(home.headers.get('x-atelier-source'), env.ATELIER_SOURCE)
  const version = await worker.fetch(new Request('https://atelier.invalid/atelier-version.json'), env)
  assert.equal(version.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await version.json(), { source: env.ATELIER_SOURCE, server: 'current' })
  const { code } = await post(a, 'create', { name: 'Lou', token: 'a'.repeat(64), private: false, goal: 5 })
  assert.equal((await post(a, 'list')).matches[0].code, code)
  assert.deepEqual((await post(b, 'list')).matches, [])
  const { seat } = await post(a, 'join', { name: 'Noé', token: 'b'.repeat(64), code })
  assert.equal(seat, 1)
  console.log('Atelier vérifié. Menu de test, fichier autonome et salons isolés.')
} finally {
  a.db.close()
  b.db.close()
}
