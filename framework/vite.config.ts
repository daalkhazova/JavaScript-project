import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
})

