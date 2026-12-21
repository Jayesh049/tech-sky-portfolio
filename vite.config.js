import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Set VITE_BASE=/tech-sky-portfolio/ when deploying to https://<user>.github.io/tech-sky-portfolio/
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'overview.html', 'lab.html'],
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three';
        },
      },
    },
    chunkSizeWarningLimit: 1400,
  },
});
