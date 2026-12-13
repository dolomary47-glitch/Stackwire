// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Placeholder until the production domain is confirmed (brief §1).
  // Override with SITE_URL in the hosting environment.
  site: process.env.SITE_URL ?? 'https://stackwire.dev',
  prefetch: true,
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      // English stays at /, French lives under /fr/.
      prefixDefaultLocale: false,
    },
  },
});
