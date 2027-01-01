// Workers Builds deploys independently. This job only reads the public site.
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'

const site = 'https://badmintoncard-atelier.thomas1298.workers.dev'
const source = process.env.GITHUB_SHA
assert.match(source, /^[a-f0-9]{40}$/)

async function check(path, options = {}) {
  const res = await fetch(site + path, {
    ...options, redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(10000),
  })
  assert.ok(res.ok, path + ' HTTP ' + res.status)
  return res
}

async function verify() {
  const live = await (await check('/atelier-version.json')).json()
  assert.equal(live.source, source, 'Déploiement Cloudflare en attente de la bonne révision')
  assert.equal(live.server, 'current')
  const page = await check('/')
  assert.equal(page.headers.get('x-atelier-source'), source)
  const html = await page.text()
  assert.match(html, /data-atelier/)
  assert.match(html, /Version de test/)
  const assets = [...html.matchAll(/(?:src|href)="\.\/(assets\/[\w.-]+)"/g)]
  assert.ok(assets.length > 0)
  for (const [, file] of assets) await check('/' + file, { method: 'HEAD' })
  // Without these two files the game still runs, but no longer installs.
  for (const file of ['app.webmanifest', 'sw.js']) await check('/' + file, { method: 'HEAD' })
  // Listing available matches checks D1 without creating a room or logging names.
  const res = await check('/api/duel', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ op: 'list', protocol: 2 }),
  })
  assert.ok(Array.isArray((await res.json()).matches))
  console.log('Atelier en ligne, jeu et duels vérifiés', source, site)
}

const deadline = Date.now() + 210000
for (;;) {
  try {
    await verify()
    break
  } catch (error) {
    if (Date.now() >= deadline) throw error
    console.log('Nouvel essai dans 10 secondes.', error.message)
    await wait(10000)
  }
}
