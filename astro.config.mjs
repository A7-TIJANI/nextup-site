import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site';

// TODO(domain): replace the placeholder site URL when the real domain exists.
// Until then the free preview subdomain is used and indexing is disabled
// via PUBLIC_ALLOW_INDEXING=false (see .env.example).
export default defineConfig({
  site: 'https://nextup-media.example',
  trailingSlash: 'always',
  // Keep scripts and styles in files, so the security policy in public/_headers
  // does not need to allow inline code.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  compressHTML: true, // keep the Astro 5 whitespace handling
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ar',
        locales: { ar: 'ar', en: 'en' },
      },
      // Leave out the "/" redirect, and the privacy page until its text is approved.
      filter: (page) => new URL(page).pathname !== '/' && (site.privacyApproved || !page.includes('/privacy')),
    }),
  ],
});
