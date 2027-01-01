import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { pack } from '../atelier/pack.mjs'
import { cloudflareConfig } from '../atelier/cloudflare.mjs'

const sha = 'a'.repeat(40)
const cloud = {
  WORKERS_CI_BRANCH: 'atelier', WORKERS_CI_COMMIT_SHA: sha,
  ATELIER_D1_ID: '11111111-2222-4333-8444-555555555555',
}
const sql = ['0000_superb_warbound', '0001_presence_chat']
  .map(name => readFileSync(new URL('./online/drizzle/' + name + '.sql', import.meta.url), 'utf8'))
  .join('')

test('Cloudflare livre le jeu et les duels sur le même Worker de test', () => {
  const config = cloudflareConfig(cloud, sql)
  assert.equal(config.name, 'badmintoncard-atelier')
  assert.equal(config.vars.ATELIER_SOURCE, sha)
  assert.equal(config.preview_urls, false)
  assert.equal(config.assets.binding, 'ASSETS')
  assert.deepEqual(config.d1_databases, [
    { binding: 'DB', database_name: 'badmintoncard-atelier', database_id: cloud.ATELIER_D1_ID },
  ])
})

test('Cloudflare refuse les autres branches, une base factice et un schéma inconnu', () => {
  for (const branch of ['main', 'atelier-site', '', undefined])
    assert.throws(() => cloudflareConfig({ ...cloud, WORKERS_CI_BRANCH: branch }, sql), /branche/)
  for (const id of [undefined, '00000000-0000-0000-0000-000000000000', 'DB'])
    assert.throws(() => cloudflareConfig({ ...cloud, ATELIER_D1_ID: id }, sql), /ATELIER_D1_ID/)
  assert.throws(() => cloudflareConfig({ ...cloud, WORKERS_CI_COMMIT_SHA: 'HEAD' }, sql), /Git/)
  assert.throws(() => cloudflareConfig(cloud, sql + 'SELECT 1;'), /migration/)
})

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
  file('client/app.webmanifest', '{}')
  file('client/sw.js', '')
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
    'client/app.webmanifest', 'client/assets/ui-A932.css', 'client/index.html', 'client/sw.js',
    'drizzle/meta/_journal.json', 'server/index.js',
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
