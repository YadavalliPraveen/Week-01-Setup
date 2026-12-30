import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    assetsInlineLimit: 1000000,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 2400,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
