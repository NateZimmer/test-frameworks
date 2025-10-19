import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import gzipPlugin from 'rollup-plugin-gzip';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  build: {
    rollupOptions: {
      plugins: [gzipPlugin()]
    }
  }
})
