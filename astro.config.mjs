import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://altera-lab.ru',
  output: 'static',
  server: {
    host: true,
    allowedHosts: ['.e2b.app', 'localhost'],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
