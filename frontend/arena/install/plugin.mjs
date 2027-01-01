import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const read = (name) => readFileSync(new URL(name, import.meta.url))
const digest = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10)
const night = '#160f24'

// Name the icons after their content, like every other file of the web build.
const icons = ['icon-192', 'icon-512', 'icon-mask-512', 'icon-apple-180'].map((name) => {
  const source = read(name + '.png')
  return { name, source, path: `assets/${name}-${digest(source)}.png` }
})
const pathOf = (name) => icons.find((icon) => icon.name === name).path

export const webManifest = () => ({
  id: './',
  name: 'BadmintonCard · Atelier',
  short_name: 'BadmintonCard',
  description: 'Version de test du jeu de cartes de badminton',
  lang: 'fr',
  start_url: './',
  scope: './',
  display: 'fullscreen',
  orientation: 'any',
  background_color: night,
  theme_color: night,
  categories: ['games', 'sports'],
  icons: [
    { src: './' + pathOf('icon-192'), sizes: '192x192', type: 'image/png' },
    { src: './' + pathOf('icon-512'), sizes: '512x512', type: 'image/png' },
    { src: './' + pathOf('icon-mask-512'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
})

export function serviceWorker(build) {
  return read('sw.js').toString().replace('__BUILD__', () => JSON.stringify(build))
}

// Web build only. The single-file game and the local editor stay as they are.
export function installable() {
  return {
    name: 'atelier-install',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: () => [
        { tag: 'link', attrs: { rel: 'manifest', href: './app.webmanifest' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: './' + pathOf('icon-apple-180') } },
        { tag: 'meta', attrs: { name: 'apple-mobile-web-app-capable', content: 'yes' } },
        { tag: 'meta', attrs: { name: 'apple-mobile-web-app-title', content: 'BadmintonCard' } },
        // A solid black strip keeps the iPhone clock and camera off the score.
        { tag: 'meta', attrs: { name: 'apple-mobile-web-app-status-bar-style', content: 'black' } },
        {
          tag: 'script',
          children: `if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}))`,
        },
      ].map((tag) => ({ ...tag, injectTo: 'head' })),
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
        for (const { path, source } of icons) emit(path, source)
        emit('app.webmanifest', JSON.stringify(webManifest(), null, 2))
        const files = Object.keys(bundle).filter((file) => file.startsWith('assets/')).sort()
        const html = String(bundle['index.html'].source)
        const entry = Object.values(bundle).find((chunk) => chunk.isEntry).fileName
        const version = digest(files.join('\n') + html)
        emit('sw.js', serviceWorker({ version, entry, files }))
      },
    },
  }
}
