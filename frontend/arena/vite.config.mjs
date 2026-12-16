import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  const web = mode === 'web'
  return {
    root: fileURLToPath(new URL('.', import.meta.url)),
    base: './',
    server: { fs: { allow: [fileURLToPath(new URL('../../', import.meta.url))] } },
    build: web
      ? {
          outDir: 'web/dist',
          rollupOptions: {
            output: {
              // Keep Three.js cacheable when only the game changes.
              manualChunks(id) {
                if (id.includes('/node_modules/three/')) return 'three'
              },
            },
          },
        }
      : { outDir: 'dist', assetsInlineLimit: 4000000 },
    plugins: web
      ? [
          {
            name: 'arena-playtest',
            transformIndexHtml(html) {
              return html.replace(
                '<title>BadmintonCard</title>',
                '<meta name="robots" content="noindex, nofollow" />\n    <title>BadmintonCard Arena</title>',
              )
            },
          },
        ]
      : [viteSingleFile()],
  }
})
