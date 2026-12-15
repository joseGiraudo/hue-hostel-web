// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Placeholder: el dominio real se define en el cierre (SEO/sitemap).
  site: 'https://huehostel.uy',
  integrations: [
    sitemap({
      // Agrupa las 3 rutas localizadas con sus alternates hreflang. El valor
      // de `pt` es pt-BR, igual que en <html lang> (ver i18n/utils.ts).
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', en: 'en', pt: 'pt-BR' },
      },
      // La raíz "/" es solo una redirección a /es/: fuera del sitemap.
      filter: (page) => new URL(page).pathname !== '/',
    }),
  ],
  i18n: {
    locales: ['es', 'en', 'pt'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
