import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/data/en/')) return 'english-content'
        },
      },
    },
  },
  test: { include: ['tests/**/*.test.ts'] },
})
