import { localDuel } from '../atelier/duel.mjs'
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
    plugins: web ? [] : [localDuel(), viteSingleFile()],
  }
})
