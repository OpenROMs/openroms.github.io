// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Organisation site: served from the repository root, so no `base` is set.
export default defineConfig({
  site: 'https://openrom.dpdns.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
