import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'precache-lesson-chunks',
    apply: 'build',
    writeBundle({ dir }, bundle) {
      // Include even the lazy lessons a learner has yet to open.
      const assets = Object.keys(bundle).filter(path => path.startsWith('assets/')).map(path => '/' + path)
      const worker = readFileSync('public/sw.js', 'utf8').replace('/* build assets */', JSON.stringify(assets).slice(1, -1))
      writeFileSync(resolve(dir ?? 'dist', 'sw.js'), worker)
    },
  }],
  server: { proxy: { '/api': 'http://127.0.0.1:8788' } },
})
