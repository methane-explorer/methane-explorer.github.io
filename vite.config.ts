import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Serve under /methane-explorer/ on GitHub Pages; root path locally
  base: process.env.GITHUB_ACTIONS ? '/methane-explorer/' : '/',
  plugins: [react()],
  server: {
    port: 3000,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
