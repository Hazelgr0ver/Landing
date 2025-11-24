import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import compression from 'vite-plugin-compression2';

export default defineConfig({
  plugins: [react(), compression({ algorithm: 'gzip' })], // Сжатие для JS/CSS
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 250, // Предупреждение, если JS >250KB
    cssCodeSplit: false, // Все CSS в один файл (по ТЗ)
    minify: 'esbuild', // Минификация для меньшего размера
  },
});