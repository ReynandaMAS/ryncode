import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // alamat relatif, supaya situs juga jalan di dalam subfolder
  plugins: [react()],
});
