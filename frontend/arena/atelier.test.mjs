import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pack } from '../atelier/pack.mjs'

const sha = 'a'.repeat(40)
function setup(t) {
  const root = mkdtempSync(join(tmpdir(), 'bc-pack-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const input = join(root, 'dist')
  const output = join(root, 'livraison')
  function file(name, text) {
    mkdirSync(dirname(join(input, name)), { recursive: true })
    writeFileSync(join(input, name), text)
  }
  file('client/index.html', '<b data-atelier>Version de test</b>')
  file('client/assets/ui-A932.css', 'body { color: white; }')
  file('server/index.js', 'export default {}')
  file('server/wrangler.json', '{}')
  file('.openai/hosting.json', '{}')
  file('.openai/drizzle/meta/_journal.json', '{"entries":[]}')
  return { input, output, file }
}

test('Livraison de test limitée aux fichiers nécessaires, sans identifiant de site', (t) => {
  const { input, output } = setup(t)
  pack(input, output, sha)
  const manifest = JSON.parse(readFileSync(join(output, 'atelier.json')))
  assert.equal(manifest.revision, sha)
  assert.deepEqual(Object.keys(manifest.files).sort(), [
    'client/assets/ui-A932.css', 'client/index.html', 'drizzle/meta/_journal.json', 'server/index.js',
  ])
})
test('Le paquet écarte les versions étrangères et les fichiers privés', (t) => {
  const { input, output, file } = setup(t)
  assert.throws(() => pack(input, output, 'main'), /invalide/)
  file('client/index.html', '<b>Version de test</b>')
  assert.throws(() => pack(input, output, sha), /absent/)
  file('client/index.html', '<b data-atelier>Version de test</b><div id="keepsake"></div>')
  assert.throws(() => pack(input, output, sha), /cadeau/)
})
test('Refus d’une ressource inattendue dans le paquet', (t) => {
  const { input, output, file } = setup(t)
  file('client/assets/.env', 'test')
  assert.throws(() => pack(input, output, sha), /inattendue/)
})
