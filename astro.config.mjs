import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://simonandresvera-sketch.github.io',
  base: '/SERVICIOTECNICO-2.0',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  }
});
