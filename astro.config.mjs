import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://c9ine.com',
  output: 'static',
  image: {
    domains: [],
  },
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ar: 'ar',
        },
      },
      // Direct-link-only page (sent to individual customers, never linked
      // from nav) — keep it out of the sitemap alongside its noindex tag.
      filter: (page) => !page.includes('/billing-authorization'),
    }),
  ],
});
