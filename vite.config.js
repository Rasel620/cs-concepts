import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project site under /cs-concepts/, so production
// builds use that base; the dev server keeps the root base.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/cs-concepts/' : '/',
  plugins: [react()],
}));
