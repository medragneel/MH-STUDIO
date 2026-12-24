import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://mh-studio.online',
    integrations: [
        sitemap({
            i18n: {
                defaultLocale: 'ar',
                locales: { ar: 'ar', en: 'en', fr: 'fr' },
            },
        }),
    ],
});
