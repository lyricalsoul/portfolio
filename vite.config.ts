import { existsSync } from 'node:fs'
import adapter from '@sveltejs/adapter-node'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

// for FM_API_KEY: neither bun nor vite passes .env on to the server code
if (existsSync('.env')) process.loadEnvFile()

export default defineConfig({
  server: { fs: { allow: ['icons'] } }, // outside src, so the dev server blocks it by default
  plugins: [
    sveltekit({ adapter: adapter(), paths: { origin: 'https://lyricalsoul.io', relative: false } }),
  ],
})
