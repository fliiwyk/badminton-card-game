// Only the generated, ignored build directory receives the D1 identifier.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// The two SQL migrations already applied to the separate Atelier database.
// Validate a new migration on that database before updating this fingerprint.
const schema = '69204a1cdfd75e8d1c526e7fad2883bc93e65c41a49ecc8893efcbb69a48b24a'

export function cloudflareConfig(env, sql) {
  const { WORKERS_CI_BRANCH: branch, WORKERS_CI_COMMIT_SHA: source, ATELIER_D1_ID: id } = env
  if (branch !== 'atelier') throw new Error('Publication réservée à la branche atelier')
  if (!/^[a-f0-9]{40}$/.test(source)) throw new Error('Révision Git invalide')
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id) || /^[-0]+$/.test(id))
    throw new Error('Identifiant ATELIER_D1_ID manquant ou invalide')
  if (createHash('sha256').update(sql.replaceAll('\r\n', '\n')).digest('hex') !== schema)
    throw new Error('Vérifier la migration de la base D1 de test avant de publier')
  return {
    name: 'badmintoncard-atelier',
    main: 'index.js',
    compatibility_date: '2025-11-01',
    workers_dev: true,
    preview_urls: false,
    assets: {
      directory: '../client', binding: 'ASSETS',
      run_worker_first: ['/', '/index.html', '/atelier-version.json', '/api/*'],
    },
    d1_databases: [{ binding: 'DB', database_name: 'badmintoncard-atelier', database_id: id }],
    vars: { ATELIER_SOURCE: source },
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = new URL('../arena/hosted/dist/', import.meta.url)
  const dir = new URL('.openai/drizzle/', dist)
  const sql = readdirSync(dir).filter(name => name.endsWith('.sql')).sort()
    .map(name => readFileSync(new URL(name, dir), 'utf8')).join('')
  const config = cloudflareConfig(process.env, sql)
  writeFileSync(new URL('server/wrangler.atelier.json', dist), JSON.stringify(config, null, 2))
  console.log('Jeu et serveur Atelier prêts pour Cloudflare', config.vars.ATELIER_SOURCE)
}
