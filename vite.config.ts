import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@edition': fileURLToPath(
        new URL('./src/data/' + (mode === 'original' ? 'original' : 'sahil') + '.ts', import.meta.url),
      ),
      '@assets': fileURLToPath(
        new URL('./src/data/assets.' + (mode === 'original' ? 'original' : 'sahil') + '.ts', import.meta.url),
      ),
    },
  },
  server: { host: '127.0.0.1' },
  build: {
    target: 'es2020',
    assetsInlineLimit: () => true,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
}));
