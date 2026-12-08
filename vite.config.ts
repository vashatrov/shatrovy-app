import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Сборка для загрузчика на странице Tilda (решение D2):
// Точка входа сохраняет имя app.js. Тяжёлые разделы грузятся по требованию.
export default defineConfig({
  plugins: [react(), {
    name: 'shatrovy-stable-loader',
    enforce: 'post',
    generateBundle(_options, bundle) {
      // Tilda cache-busts app.js with a query string. A lazy module importing
      // app.js without that query would create a second React/auth runtime.
      // All modules instead share the same content-addressed core URL.
      const core = Object.values(bundle).find(file => file.type === 'chunk' && file.isEntry)
      if (!core) this.error('Missing app core')
      this.emitFile({ type: 'asset', fileName: 'app.js', source: `import './${core.fileName}';\n` })
    },
  }],
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        entryFileNames: 'app-core-[hash].js',
        chunkFileNames: 'app-[name]-[hash].js',
        assetFileNames: '[name][extname]',
      },
    },
  },
})
