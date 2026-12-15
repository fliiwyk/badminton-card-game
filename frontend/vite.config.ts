import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'offline' && viteSingleFile()],
  server: { fs: { allow: ['.', '../backend/src'] } },
  build: { outDir: mode === 'offline' ? 'dist/offline' : 'dist' },
}))
