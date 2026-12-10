import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Two pages on one origin (ADR 0002): the drawing window and the projector window.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        drawing: resolve(import.meta.dirname, 'index.html'),
        projector: resolve(import.meta.dirname, 'projector.html'),
      },
    },
  },
});
