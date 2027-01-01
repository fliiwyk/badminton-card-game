import { localDuel } from '../atelier/duel.mjs'
import { installable } from './install/plugin.mjs'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  const web = mode === 'web'
  return {
    root: fileURLToPath(new URL('.', import.meta.url)),
    base: './',
    server: {
      host: '127.0.0.1',
      port: 5187,
      strictPort: true,
      fs: { allow: [fileURLToPath(new URL('../../', import.meta.url))] },
    },
    // The built site, with its service worker. See npm run atelier:installer.
    preview: { host: '127.0.0.1', port: 5188, strictPort: true },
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
    plugins: web ? [localDuel(), installable()] : [localDuel(), viteSingleFile()],
  }
})
