import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
        include: ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
        exclude: ['**/node_modules/**', '**/e2e/**'],
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, './src'),
            '@component': resolve(__dirname, './src/components'),
            '@util': resolve(__dirname, './src/utils'),
        },
    },
})
