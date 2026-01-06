import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@component': path.resolve(__dirname, './src/components'),
      '@module': path.resolve(__dirname, './src/modules'),
      '@util': path.resolve(__dirname, './src/utils'),
      '@hook': path.resolve(__dirname, './src/hooks'),
      '@style': path.resolve(__dirname, './src/styles'),
      '@asset': path.resolve(__dirname, './src/assets'),
    },
  },
  server: {
    host: true,
    allowedHosts: ['.kikedevs.test', '*.kikedevs.test'],
    https: {
      key: fs.readFileSync('_wildcard.kikedevs.test-key.pem'),
      cert: fs.readFileSync('_wildcard.kikedevs.test.pem'),
    },
  }
})
