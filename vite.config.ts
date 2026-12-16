import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base so the site works on GitHub Pages under /product-showcase/.
  base: './',
  server: { port: 5175 },
  build: { target: 'es2022' },
});
