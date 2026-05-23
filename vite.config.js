import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE is only set by the GitHub Pages workflow (`/melihatours/`).
// Vercel and local dev fall through to `/` so the site keeps working at root.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          animation: ['framer-motion', 'gsap'],
          swiper: ['swiper'],
        },
      },
    },
  },
});
