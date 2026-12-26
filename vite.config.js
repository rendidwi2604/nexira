import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  esbuild: {
    legalComments: 'none',
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    modulePreload: {
      // Only preload critical initial chunks; let lazy HeroScene (Three.js) load after first paint
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !dep.includes('HeroScene') && !dep.includes('three')),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/framer-motion')) return 'motion';
        },
      },
    },
  },
});
