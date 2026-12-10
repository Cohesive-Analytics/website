import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.cohesiveanalytics.ie',
  output: 'static',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: []
});
