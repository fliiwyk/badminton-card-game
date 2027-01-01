// Only the compiled test client, the Worker and its schema leave the build.
// Deployment identity and credentials stay with the receiver.
import { readFileSync, readdirSync, mkdirSync, writeFileSync, lstatSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

export function pack(input, output, revision) {
  if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error('Révision Git invalide')
  const files = {}
  function add(relative, target = relative) {
    const file = join(input, relative)
    if (!lstatSync(file).isFile()) throw new Error('Fichier non ordinaire dans le paquet')
    const bytes = readFileSync(file)
    if (/\.(?:html|css|js)$/.test(target) &&
        /badmintoncard-arena\.|id=["']keepsake["']|Pour Papa|cadeau\.mp4/i.test(bytes.toString())) {
      throw new Error('Élément du jeu principal ou du cadeau interdit')
    }
    const dest = join(output, target)
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, bytes, { flag: 'wx' })
    files[target] = createHash('sha256').update(bytes).digest('hex')
  }
  const html = readFileSync(join(input, 'client/index.html'), 'utf8')
  if (!html.includes('data-atelier') || !html.includes('Version de test')) throw new Error('Atelier absent')
  add('client/index.html')
  add('client/app.webmanifest')
  add('client/sw.js')
  add('server/index.js')
  for (const asset of readdirSync(join(input, 'client/assets')).sort()) {
    if (!/^[a-zA-Z0-9_.-]+\.(?:css|js|mp3|wav|mp4|svg|png|webp|woff2|glb)$/.test(asset))
      throw new Error('Ressource inattendue dans le paquet')
    add('client/assets/' + asset)
  }
  const schema = '.openai/drizzle/'
  const journal = JSON.parse(readFileSync(join(input, schema, 'meta/_journal.json'), 'utf8'))
  add(schema + 'meta/_journal.json', 'drizzle/meta/_journal.json')
  for (const { tag } of journal.entries) {
    if (!/^\d{4}_[a-z0-9_]+$/.test(tag)) throw new Error('Migration inattendue')
    for (const path of [tag + '.sql', 'meta/' + tag.slice(0, 4) + '_snapshot.json']) {
      add(schema + path, 'drizzle/' + path)
    }
  }
  writeFileSync(join(output, 'atelier.json'), JSON.stringify({ revision, files }, null, 2) + '\n', { flag: 'wx' })
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  pack(fileURLToPath(new URL('../arena/hosted/dist/', import.meta.url)), process.argv[2], process.argv[3])
}
