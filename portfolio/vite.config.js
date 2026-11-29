import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: {
    '#components': resolve('src/components'), '#constants': resolve('src/constants'),
    '#store': resolve('src/store'), '#hoc': resolve('src/hoc'), '#windows': resolve('src/windows'), '#site': resolve('.')
  }},
  build: { outDir: 'dist', emptyOutDir: true, assetsDir: 'static' }
});
