import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    base: mode === 'extension' ? './' : '/Qpay/',
    envPrefix: ['VITE_', 'CMC_'],
    resolve: {
      alias: {
        // Allows: import { ... } from "@/lib/aevum"
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    define: {
      // Required by viem / wagmi for browser compatibility
      global: 'globalThis',
    },
  }
})