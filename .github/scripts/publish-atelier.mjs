// Runs in the publish job, after both the game and the package have been checked.
// Only Node built-ins. The downloaded game is data, never executed by this job.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, lstatSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { setTimeout as wait } from 'node:timers/promises'

const site = 'https://badmintoncard-atelier.companionablesunflower16.chatgpt.site'
const endpoint = site + '/api/atelier/release'
const hash = data => createHash('sha256').update(data).digest('hex')
const ref = /^[a-f0-9]{40}$/

export function packet(dir, source, built) {
  assert(ref.test(source) && ref.test(built), 'Révisions absentes')
  const manifest = JSON.parse(readFileSync(join(dir, 'atelier.json')))
  assert.equal(manifest.revision, source)
  const entries = []
  const content = []
  for (const [file, digest] of Object.entries(manifest.files)) {
    assert(/^(client\/index\.html|client\/assets\/[\w.-]+\.(js|css|mp3|wav|mp4|svg|png|webp|woff2|glb)|server\/index\.js|drizzle\/(meta\/)?[\w-]+\.(json|sql))$/.test(file))
    const path = join(dir, file)
    assert(lstatSync(path).isFile())
    const bytes = readFileSync(path)
    assert.equal(hash(bytes), digest, 'Le fichier vérifié a changé')
    entries.push([file, bytes.length, digest])
    content.push(bytes)
  }
  const bytes = Buffer.concat([Buffer.from(JSON.stringify({source, built, entries}) + '\n'), ...content])
  assert(bytes.length <= 24 * 1024 * 1024, 'Envoi trop volumineux')
  return bytes
}

async function publish(env) {
  const { GITHUB_SHA: source, BUILT_SHA: built, RUNNER_TEMP: tmp } = env
  assert.equal(env.GITHUB_REPOSITORY, 'fliiwyk/badminton-card-game')
  assert.equal(env.GITHUB_REF, 'refs/heads/atelier')
  assert.equal(env.GITHUB_EVENT_NAME, 'push')
  const dir = join(tmp, 'livraison')
  const body = packet(dir, source, built)
  const fingerprint = hash(body)
  const url = new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL)
  url.searchParams.set('audience', endpoint + '/' + fingerprint)
  const auth = await fetch(url, {
    headers: { Authorization: 'Bearer ' + env.ACTIONS_ID_TOKEN_REQUEST_TOKEN },
    signal: AbortSignal.timeout(15000), redirect: 'error',
  })
  assert(auth.ok, 'GitHub n’a pas émis la preuve de publication')
  const {value} = await auth.json()
  assert(value)
  console.log('::add-mask::' + value)
  const headers = { 'content-type': 'application/octet-stream', 'x-atelier-sha256': fingerprint, 'x-atelier-proof': value }
  for (let attempt = 1; attempt <= 3; attempt++) {
    const response = await fetch(endpoint, { method: 'POST', headers, body, redirect: 'error', signal: AbortSignal.timeout(45000) })
      .catch(() => null)
    if (response?.ok) {
      const receipt = await response.json()
      assert.equal(receipt.source, source)
      assert.equal(receipt.built, built)
      break
    }
    const status = response?.status || 0
    const reason = response ? (await response.text()).slice(0, 100).replace(/[\r\n]/g, ' ') : 'réseau'
    if (attempt === 3 || (status > 0 && status < 500 && status !== 429))
      throw new Error('Atelier HTTP ' + status + ' — ' + reason)
    await wait(3000 * attempt)
  }
  // Confirm what a visitor actually sees, independently of the upload receipt.
  const check = async path => {
    const res = await fetch(site + path, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15000) })
    assert(res.ok, 'Lecture impossible sur le site de test')
    return res
  }
  const live = await (await check('/atelier-version.json')).json()
  assert.equal(live.source, source, 'Révision publique différente')
  assert.equal(live.built, built)
  const page = await check('/')
  assert.equal(page.headers.get('x-atelier-source'), source)
  const html = await page.text()
  // The host may append its browser check just before the closing body tag.
  const expected = readFileSync(join(dir, 'client/index.html'), 'utf8')
  const end = expected.lastIndexOf('</body>')
  assert(end > 0 && html.startsWith(expected.slice(0, end)) && html.includes('</body>'), 'Menu public différent')
  const assets = [...html.matchAll(/(?:src|href)=["']\.\/assets\/([\w.-]+)["']/g)]
  assert(assets.length > 0)
  for (const [, name] of assets) {
    const data = await (await check('/assets/' + name)).arrayBuffer()
    assert.equal(hash(Buffer.from(data)), hash(readFileSync(join(dir, 'client/assets', name))))
  }
  console.log('Atelier en ligne et contrôlé', source, site)
  if (live.server !== 'current') {
    console.log('::warning::Jeu publié. Le serveur des duels a aussi changé et nécessite une mise à jour distincte sur Sites.')
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await publish(process.env)
}
