import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://Rupesh981.github.io',
  base: '/sawariya-astro/',
  output: 'static',
  build: {
    assets: 'assets',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: true,
});