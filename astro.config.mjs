import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.cohesiveanalytics.ie',
  output: 'static',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: []
});
