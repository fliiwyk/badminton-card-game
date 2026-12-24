import { build } from 'vite'
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
const web = new URL('../web/dist/', import.meta.url)
const dist = new URL('../hosted/dist/', import.meta.url)
const html = await readFile(new URL('index.html', web), 'utf8')
if (html.includes('id="keepsake"')) throw new Error('Dédicace privée dans le jeu public')
if (!html.includes('data-atelier')) throw new Error('La page de test est attendue')
await build({
  configFile: false,
  root: here,
  define: { __GAME_HTML__: JSON.stringify(html) },
  build: {
    ssr: 'worker.js',
    outDir: fileURLToPath(dist),
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'server/index.js' } },
  },
})
await cp(web, new URL('client/', dist), { recursive: true })
await mkdir(new URL('.openai/', dist), { recursive: true })
await cp(new URL('./drizzle/', import.meta.url), new URL('.openai/drizzle/', dist), { recursive: true })
await writeFile(
  new URL('server/wrangler.json', dist),
  JSON.stringify(
    {
      name: 'badmintoncard-atelier',
      main: 'index.js',
      compatibility_date: '2025-11-01',
      assets: { directory: '../client', binding: 'ASSETS' },
      d1_databases: [
        {
          binding: 'DB',
          database_name: 'badmintoncard-atelier-local',
          database_id: '00000000-0000-4000-8000-000000000000',
        },
      ],
    },
    null,
    2,
  ),
)
