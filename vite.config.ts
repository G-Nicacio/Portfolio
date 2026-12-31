import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import vercel from './vercel.json' with { type: 'json' }

export default defineConfig({
  plugins: [react(), tailwind()],
  envPrefix: [],
  build: { assetsInlineLimit: 0, sourcemap: false },
  preview: {
    headers: Object.fromEntries(vercel.headers[0].headers.map(({ key, value }) => [key, value])),
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
})
