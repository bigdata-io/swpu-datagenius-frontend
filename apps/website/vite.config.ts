import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    dedupe: ['vue', 'vue-router', 'pinia', 'vue-i18n'],
  },
  // workspace 内的包以源码形式被消费，不参与依赖预构建
  optimizeDeps: {
    exclude: ['@swpu/ui', '@swpu/shared', '@swpu/types', '@swpu/utils'],
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      allow: ['../..'],
    },
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
})
