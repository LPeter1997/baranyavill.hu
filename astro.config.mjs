// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// While the site is served from lpeter1997.github.io/baranyavill.hu/ the deploy
// workflow sets SITE_BASE=/baranyavill.hu. Once the custom domain is live, it is dropped.
export default defineConfig({
  site: 'https://www.baranyavill.hu',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
