import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: served from /provome-website/
export default defineConfig({
  plugins: [react()],
  base: '/provome-website/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
