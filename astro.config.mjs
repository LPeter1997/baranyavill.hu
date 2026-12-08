// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from the custom domain root. SITE_BASE is only needed if the site is
// ever served from a subpath (e.g. a github.io project URL).
export default defineConfig({
  site: 'https://www.baranyavill.hu',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
