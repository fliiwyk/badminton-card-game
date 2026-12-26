// Read-only check after the merge. No Cloudflare credentials or test players.
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'

export async function checkLive(source, site = 'https://badmintoncard.pages.dev') {
  assert.match(source, /^[a-f0-9]{40}$/)
  async function get(path, options = {}) {
    const response = await fetch(site + path, {
      ...options, redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(10000),
    })
    assert.ok(response.ok, path + ' HTTP ' + response.status)
    return response
  }
  const live = await (await get('/version.json')).json()
  assert.equal(live.environment, 'production')
  assert.equal(live.source, source, 'Révision attendue en cours de déploiement')
  const html = await (await get('/')).text()
  assert.match(html, /id="online"/)
  assert.doesNotMatch(html, /data-atelier|id="keepsake"/)
  const assets = [...html.matchAll(/(?:src|href)="\.\/(assets\/[\w.-]+)"/g)]
  assert.ok(assets.length > 0)
  for (const [, path] of assets) await get('/' + path, { method: 'HEAD' })
  const result = await get('/api/duel', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ op: 'list', protocol: 2 }),
  })
  assert.ok(Array.isArray((await result.json()).matches))
  console.log('Jeu officiel et serveur vérifiés', source, site)
}

if (process.env.GITHUB_EVENT_NAME === 'push' && process.env.GITHUB_REF === 'refs/heads/production') {
  const deadline = Date.now() + 300000
  for (;;) {
    try {
      await checkLive(process.env.GITHUB_SHA)
      break
    } catch (error) {
      if (Date.now() >= deadline) throw error
      console.log('Publication en attente. Prochain contrôle dans dix secondes.')
      await wait(10000)
    }
  }
}
