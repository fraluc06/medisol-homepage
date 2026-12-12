import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.medisol.it',
  output: 'static',
  integrations: [sitemap()],
});
