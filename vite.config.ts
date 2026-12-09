import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    // Served from http://[Server]/XX_Module_D/
    base: '/XX_Module_D/',
    plugins: [vue(), tailwindcss()],
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
        // Dev only: the API copy lives in this project at /hotel-vue/webwanderer.
        // The built site calls /webwanderer on the server root directly.
        proxy: {
            '/webwanderer': { target: 'http://localhost', rewrite: (path) => `/hotel-vue${path}` },
        },
    },
    build: { outDir: '../XX_Module_D', emptyOutDir: true },
})
