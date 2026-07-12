import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration: React plugin + Vitest test environment
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
