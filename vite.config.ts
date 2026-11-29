import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import vue from '@vitejs/plugin-vue';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [vue()],
  publicDir: "public",
  define: {
    __VUE_PROD_DEVTOOLS__: false,
    'process.env.NODE_ENV': '"production"'
  },
  base: "/systems/blargh-genesys/",
  server: {
    port: 30001,
    open: "/",
    proxy: {
      "^(?!/systems/blargh-genesys)": "http://localhost:24567/",
      "/socket.io": {
        target: "ws://localhost:24567",
        ws: true,
      },
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: false,
    sourcemap: true,
    lib: {
      name: "blargh-genesys",
      entry: resolve(__dirname, "src/blargh-genesys.ts"),
      formats: ["es"],
      fileName: "blargh-genesys"
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
