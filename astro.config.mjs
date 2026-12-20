import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://doctormayank.com',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
