import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Сборка для загрузчика на странице Tilda (решение D2):
// один файл app.js с постоянным именем, стили встроены в JS.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        entryFileNames: 'app.js',
        chunkFileNames: 'app-[name].js',
        assetFileNames: '[name][extname]',
        codeSplitting: false,
      },
    },
  },
})
