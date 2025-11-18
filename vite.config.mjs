import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import autoprefixer from 'autoprefixer'

export default defineConfig(() => {
  return {
    plugins: [vue()],

    // En producción los assets se servirán desde /ashia/dist/...
    // (el HTML de dist/index.html lo sirve view_main.php en /ashia)
    base: '/ashia/dist/',

    css: {
      postcss: {
        plugins: [
          autoprefixer({}), // añade opciones si algún día las necesitas
        ],
      },
    },

    resolve: {
      alias: [
        // Compatibilidad con el "~" de SCSS (como en webpack)
        {
          find: /^~(.*)$/,
          replacement: '$1',
        },
        // "@/" → src/...
        {
          find: '@/',
          replacement: `${path.resolve(__dirname, 'src')}/`,
        },
        // "@" → src (algunos imports usan esto)
        {
          find: '@',
          replacement: path.resolve(__dirname, 'src'),
        },
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue', '.scss'],
    },

    server: {
      host: '0.0.0.0', // accesible desde tu PC por http://mercurio:5173
      port: 5173,
      allowedHosts: ['mercurio'],

      // Proxy: en dev, las llamadas a /ashia/index.php van al Apache local
      proxy: {
        '/ashia/index.php': {
          target: 'http://localhost',
          changeOrigin: true,
        },
      },
    },

    build: {
      // Donde se genera el build que luego leerá view_main.php
      outDir: '/var/www/html/ashia/dist',
      emptyOutDir: true,
      // si quieres debug en prod, puedes añadir: sourcemap: true
    },
  }
})
