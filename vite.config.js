import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  // Polling: the default watcher on Windows sometimes misses saves.
  server: { host: true, port: 5197, watch: { usePolling: true, interval: 300 } },
})
