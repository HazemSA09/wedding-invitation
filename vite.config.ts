import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * GitHub Pages serves this project at /wedding-invitation/, not at the root,
 * so the build needs that prefix on every asset URL. Dev stays at / so the
 * local server keeps its plain http://localhost:5180 address.
 */
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/wedding-invitation/' : '/',
  server: { port: 5180 },
}));
