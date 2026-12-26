import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Only the two migrations already applied to the production D1 database.
const approvedSchema = '69204a1cdfd75e8d1c526e7fad2883bc93e65c41a49ecc8893efcbb69a48b24a'

export function verifyRelease(env, sql) {
  if (env.CF_PAGES_BRANCH !== 'production')
    throw new Error('La publication est réservée à la branche production.')
  if (!/^[a-f0-9]{40}$/.test(env.CF_PAGES_COMMIT_SHA))
    throw new Error('Révision de production manquante ou invalide.')
  if (createHash('sha256').update(sql.replaceAll('\r\n', '\n')).digest('hex') !== approvedSchema)
    throw new Error('Vérifier la migration SQL de production avant publication.')
}

export function preparePages(input, output, env) {
  const ddl = new URL('.openai/drizzle/', input)
  const sql = readdirSync(ddl).filter(name => name.endsWith('.sql')).sort()
    .map(name => readFileSync(new URL(name, ddl), 'utf8')).join('')
  verifyRelease(env, sql)
  const client = new URL('client/', input)
  const html = readFileSync(new URL('index.html', client), 'utf8')
  if (!html.includes('id="online"') || !html.includes('id="home"'))
    throw new Error('Menu de BadmintonCard absent.')

  // Explicit allowlist. Do not copy deployment settings, databases or gift materials.
  const files = new Map([
    ['index.html', new URL('index.html', client)],
    ['_worker.js', new URL('server/index.js', input)],
  ])
  for (const entry of readdirSync(new URL('assets/', client), { withFileTypes: true })) {
    if (!entry.isFile() || !/^[\w.-]+\.(?:css|js|mp3|wav|mp4|svg|png|webp|woff2|glb)$/.test(entry.name)
      || /cadeau|keepsake|dedicace/i.test(entry.name))
      throw new Error('Ressource non autorisée dans la version officielle.')
    files.set('assets/' + entry.name, new URL('assets/' + entry.name, client))
  }
  for (const [name, path] of files) {
    if (/\.(?:html|css|js)$/.test(name) &&
      /data-atelier|Version de test|badmintoncard-atelier\.|id=["']keepsake["']|Pour Papa|cadeau\.mp4/i.test(readFileSync(path, 'utf8')))
      throw new Error('Version de test ou dédicace dans la production.')
  }
  mkdirSync(new URL('assets/', output), { recursive: true })
  for (const [name, path] of files) copyFileSync(path, new URL(name, output))
  // The static site and media need no Functions invocations.
  writeFileSync(new URL('_routes.json', output), JSON.stringify({
    version: 1, include: ['/api/*'], exclude: [],
  }))
  writeFileSync(new URL('version.json', output), JSON.stringify({
    environment: 'production', source: env.CF_PAGES_COMMIT_SHA,
  }))
  writeFileSync(new URL('_headers', output), '/version.json\n  Cache-Control: no-store\n')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const input = new URL('../arena/hosted/dist/', import.meta.url)
  const output = new URL('../arena/pages/dist/', import.meta.url)
  if (process.env.CF_PAGES_BRANCH !== 'production') throw new Error('Branche production requise.')
  rmSync(output, { recursive: true, force: true })
  preparePages(input, output, process.env)
  console.log('Jeu et serveur prêts pour Pages', process.env.CF_PAGES_COMMIT_SHA)
}
