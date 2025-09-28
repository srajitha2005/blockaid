import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    hmr: {
      overlay: false, // disables eval-based error overlays that trigger CSP
    },
  },
  esbuild: {
    sourcemap: true, // generate sourcemaps without eval
  },
});
