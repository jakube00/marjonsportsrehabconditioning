import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // The revision content is large text; keep it in its own cacheable chunk.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/data/')) return 'content';
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});
