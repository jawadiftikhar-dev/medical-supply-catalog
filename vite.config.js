import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from the domain root on Netlify. GitHub Pages serves
// project sites from a subpath, so the base is configurable at build time.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-router')) return 'router';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          return undefined;
        },
      },
    },
  },
});
