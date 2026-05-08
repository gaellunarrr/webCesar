// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://gaellunarrr.github.io',
  base: '/webCesar',
  server: {
    host: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
