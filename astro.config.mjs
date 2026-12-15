// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { defaultLocale, locales } from './src/i18n/config';

export default defineConfig({
  output: 'static',
  site: 'https://bitacoradealtura.josechay.com',
  base: '/',
  trailingSlash: 'always',
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
