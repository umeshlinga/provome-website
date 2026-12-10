import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: served from /provome-website/.
// On Vercel the same build is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL || process.env.NETLIFY ? '/' : '/provome-website/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
