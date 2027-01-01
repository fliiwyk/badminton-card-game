import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { serviceWorker, webManifest } from './install/plugin.mjs'
import { frameBoard, usableScreen } from './safe-area.js'

const site = 'https://atelier.test/'
const build = { version: 'v2', entry: 'assets/game-2.js', files: ['assets/film.mp4', 'assets/game-2.js'] }

// A phone in miniature. The network can be cut, and every request is counted.
function phone({ files = {}, caches = new Map(), version = build } = {}) {
  const network = { down: false, asked: [] }
  const handlers = {}
  const box = (name) => {
    if (!caches.has(name)) caches.set(name, new Map())
    const store = caches.get(name)
    return {
      put: async (url, answer) => void store.set(url, { body: await answer.arrayBuffer(), headers: answer.headers }),
      match: async (url) => {
        const found = store.get(url)
        return found && new Response(found.body, { headers: found.headers })
      },
    }
  }
  const scope = {
    URL, Response, setTimeout, Set, Promise, Number, String, Math, Error,
    fetch: async (request) => {
      const url = request.url ?? request
      network.asked.push(url)
      if (network.down) throw new TypeError('Hors connexion')
      const body = files[url.slice(site.length)]
      return body === undefined ? new Response('', { status: 404 }) : new Response(body)
    },
    caches: {
      open: async (name) => box(name),
      keys: async () => [...caches.keys()],
      delete: async (name) => caches.delete(name),
      match: async (url) => {
        for (const name of caches.keys()) {
          const found = await box(name).match(url)
          if (found) return found
        }
      },
    },
  }
  scope.self = {
    location: new URL('sw.js', site),
    addEventListener: (type, handler) => (handlers[type] = handler),
  }
  runInNewContext(serviceWorker(version), scope)
  const run = async (type) => {
    let work
    handlers[type]({ waitUntil: (promise) => (work = promise) })
    await work
  }
  const ask = (path, { method = 'GET', mode = 'cors', range } = {}) => {
    let answer
    const headers = new Headers(range && { range })
    handlers.fetch({ request: { url: site + path, method, mode, headers }, respondWith: (r) => (answer = r) })
    return answer
  }
  return { network, caches, files, run, ask }
}
const page = '<script src="./assets/game-2.js"></script>'
const online = { '': page, 'assets/film.mp4': '0123456789', 'assets/game-2.js': 'jeu' }

test('Une fois installé, le jeu entier s’ouvre sans connexion', async () => {
  const mobile = phone({ files: online })
  await mobile.run('install')
  await mobile.run('activate')
  mobile.network.down = true
  for (const path of ['', '#match=ABCD', 'index.html'])
    assert.equal(await (await mobile.ask(path, { mode: 'navigate' })).text(), page)
  assert.equal(await (await mobile.ask('assets/game-2.js')).text(), 'jeu')
})

test('Avec une connexion, la page vient toujours du site', async () => {
  const mobile = phone({ files: { ...online } })
  await mobile.run('install')
  mobile.files[''] = 'nouvelle version'
  assert.equal(await (await mobile.ask('', { mode: 'navigate' })).text(), 'nouvelle version')
  delete mobile.files['']
  assert.equal(await (await mobile.ask('', { mode: 'navigate' })).text(), page)
})

test('Les duels et le contrôle de version ne passent jamais par la copie du téléphone', () => {
  const mobile = phone({ files: online })
  assert.equal(mobile.ask('api/duel', { method: 'POST' }), undefined)
  assert.equal(mobile.ask('atelier-version.json'), undefined)
  assert.equal(mobile.ask('atelier-version.json', { mode: 'navigate' }), undefined)
})

test('Une mise à jour reprend les fichiers inchangés et retire l’ancienne version', async () => {
  const before = phone({
    files: { '': 'assets/game-1.js', 'assets/game-1.js': 'ancien', 'assets/film.mp4': '0123456789' },
    version: { version: 'v1', entry: 'assets/game-1.js', files: ['assets/film.mp4', 'assets/game-1.js'] },
  })
  await before.run('install')
  const after = phone({ files: online, caches: before.caches })
  await after.run('install')
  assert.deepEqual(after.network.asked, [site, site + 'assets/game-2.js'])
  assert.deepEqual([...after.caches.keys()], ['badmintoncard-v1', 'badmintoncard-v2'])
  await after.run('activate')
  assert.deepEqual([...after.caches.keys()], ['badmintoncard-v2'])
})

test('Une copie incomplète ou d’une autre version est refusée', async () => {
  await assert.rejects(phone({ files: { ...online, '': 'assets/game-3.js' } }).run('install'), /Page/)
  await assert.rejects(phone({ files: { '': page, 'assets/film.mp4': '0' } }).run('install'), /absent/)
})

test('Le générique se lit par morceaux, comme le demande l’iPhone', async () => {
  const mobile = phone({ files: online })
  await mobile.run('install')
  const part = await mobile.ask('assets/film.mp4', { range: 'bytes=2-5' })
  assert.equal(part.status, 206)
  assert.equal(part.headers.get('content-range'), 'bytes 2-5/10')
  assert.equal(await part.text(), '2345')
  assert.equal(await (await mobile.ask('assets/film.mp4', { range: 'bytes=7-' })).text(), '789')
  assert.equal((await mobile.ask('assets/film.mp4', { range: 'bytes=10-' })).status, 416)
})

test('L’application garde l’étiquette de test, et ses icônes ont la taille annoncée', () => {
  const { name, display, icons } = webManifest()
  assert.match(name, /Atelier/)
  assert.equal(display, 'fullscreen')
  for (const { src, sizes } of icons) {
    const png = readFileSync(new URL('./install/' + src.match(/icon-(?:mask-)?\d+/)[0] + '.png', import.meta.url))
    assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), sizes)
  }
})

test('Le terrain reste identique sans encoche, et s’en écarte en plein écran', () => {
  const board = { boardWidth: 1550, baseHeight: 1000 }
  const none = { top: 0, bottom: 0, side: 0 }
  const plain = frameBoard(board, usableScreen(1550, 1000, none), none)
  assert.deepEqual(plain, { unit: 1, midY: 500, viewBox: '25 0 1550 1000' })
  const edges = { top: 40, bottom: 20, side: 47 }
  const phoneBoard = frameBoard(board, usableScreen(1644, 1060, edges), edges)
  assert.deepEqual(phoneBoard, { unit: 1, midY: 490, viewBox: '-22 -40 1644 1060' })
})
