import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Load .env, .env.local, .env.[mode], .env.[mode].local into `env`
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    define: {
      // Injected at build/dev time from .env.local — used as fallback when
      // window.__APP_CONFIG__ is not set (i.e. outside Docker).
      __SPOOLMAN_PUBLIC_URL__: JSON.stringify(env.SPOOLMAN_PUBLIC_URL ?? ''),
    },
    server: {
      proxy: {
        '/api': {
          // Set SPOOLMAN_URL in .env.local for local dev (see .env.example)
          target: env.SPOOLMAN_URL ?? 'http://localhost:7912',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/api/v1'),
        },
        '/spoolmansync-api': {
          // Set SPOOLMANSYNC_URL in .env.local for local dev
          target: env.SPOOLMANSYNC_URL ?? 'http://localhost:3000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/spoolmansync-api/, '/api'),
        },
      },
    },
  }
})
