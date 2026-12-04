import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const base = process.env.PAGES_BASE ?? '/'

function publicAssetBase(): Plugin {
  return {
    name: 'public-asset-base',
    enforce: 'pre',
    transform(code, id) {
      if (base === '/' || !id.includes('/src/') || id.includes('node_modules')) return null
      return { code: code.replace(/(["'`])\/(images)\//g, `$1${base}$2/`), map: null }
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), publicAssetBase()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
