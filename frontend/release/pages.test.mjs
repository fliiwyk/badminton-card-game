import test from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { preparePages, verifyRelease } from './pages.mjs'

const source = 'c'.repeat(40)
const env = { CF_PAGES_BRANCH: 'production', CF_PAGES_COMMIT_SHA: source }
const compiled = new URL('../arena/hosted/dist/', import.meta.url)

test('Un envoi sur main ou atelier ne publie pas la production', () => {
  for (const branch of ['main', 'atelier', 'atelier-site', 'production-test', undefined])
    assert.throws(() => verifyRelease({ ...env, CF_PAGES_BRANCH: branch }, ''), /branche/)
  assert.throws(() => verifyRelease({ ...env, CF_PAGES_COMMIT_SHA: 'main' }, ''), /Révision/)
  assert.throws(() => verifyRelease(env, 'SELECT 1;'), /migration/)
})

test('Le paquet Pages contient le jeu officiel, les ressources et le serveur sans identifiants', async t => {
  const tmp = mkdtempSync(join(tmpdir(), 'bc-pages-'))
  t.after(() => rmSync(tmp, { recursive: true, force: true }))
  const out = pathToFileURL(tmp + '/')
  preparePages(compiled, out, env)
  assert.deepEqual(readdirSync(out).sort(), [
    '_headers', '_routes.json', '_worker.js', 'assets', 'index.html', 'version.json',
  ])
  const read = path => readFileSync(new URL(path, out), 'utf8')
  assert.deepEqual(JSON.parse(read('version.json')), { environment: 'production', source })
  assert.deepEqual(JSON.parse(read('_routes.json')).include, ['/api/*'])
  const links = [...read('index.html').matchAll(/(?:src|href)="\.\/(assets\/[\w.-]+)"/g)]
  assert.ok(links.length)
  for (const [, path] of links) assert.ok(readFileSync(new URL(path, out)).length)
  const { default: worker } = await import(new URL('_worker.js', out))
  const response = await worker.fetch(new Request('https://game.invalid/api/duel'), {})
  assert.equal(response.status, 405)
  assert.equal((await response.json()).error, 'Utilisez le menu Jouer en ligne.')

  // Test rejection using a separate temporary copy of the input.
  const copy = new URL('fixture/', out)
  cpSync(compiled, copy, { recursive: true })
  for (const extra of ['data-atelier', 'Pour Papa', 'id="keepsake"']) {
    writeFileSync(new URL('client/index.html', copy), read('index.html') + extra)
    assert.throws(() => preparePages(copy, new URL('rejected/', out), env), /dédicace/)
  }
})
