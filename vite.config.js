import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const plugins = [react()]
  if (/^ca-pub-\d+$/.test(env.VITE_ADSENSE_CLIENT_ID || '')) {
    plugins.push({
      name: 'adsense-account-meta',
      transformIndexHtml: () => [{
        tag: 'meta',
        attrs: { name: 'google-adsense-account', content: env.VITE_ADSENSE_CLIENT_ID },
        injectTo: 'head',
      }],
    })
  }
  return {
    plugins,
    base: './',
    build: {
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/@firebase') || id.includes('node_modules/firebase')) return 'firebase'
            if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react'
          },
        },
      },
    },
  }
})
