import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  // Served from https://iamsayeduzzman.github.io/github-user-explorer/,
  // so all built asset URLs and client-side routes must be prefixed with
  // the repo name. Vite exposes this same value at runtime as
  // `import.meta.env.BASE_URL`, which the router uses as its basename.
  base: '/github-user-explorer/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
});
