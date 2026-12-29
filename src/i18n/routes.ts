import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLocale, locales, type Locale } from './config';

const pagePaths = {
  home: { es: '', en: '' },
  about: { es: 'acerca-de-mi', en: 'about' },
  blogs: { es: 'blogs', en: 'blogs' },
  gallery: { es: 'galeria', en: 'gallery' },
  notFound: { es: '404', en: '404' },
} as const;

export type PageName = keyof typeof pagePaths;
export type AlternateLinks = Partial<Record<Locale, string>>;

export function localeFromUrl(url: URL): Locale {
  const path = url.pathname.slice(import.meta.env.BASE_URL.length).split('/')[0];
  return locales.find((locale) => locale !== defaultLocale && locale === path) ?? defaultLocale;
}

export function pageUrl(page: PageName, locale: Locale): string {
  if (page === 'notFound' && locale === defaultLocale) return `${import.meta.env.BASE_URL}404.html`;
  return getRelativeLocaleUrl(locale, pagePaths[page][locale]);
}

export function articleUrl(kind: 'expeditions' | 'journal' | 'blogs', locale: Locale, slug: string): string {
  const section = kind === 'blogs' ? 'blogs' : kind === 'expeditions'
    ? (locale === 'es' ? 'expediciones' : 'expeditions')
    : (locale === 'es' ? 'bitacora' : 'journal');
  return getRelativeLocaleUrl(locale, `${section}/${slug}`);
}

export function pageAlternates(url: URL): AlternateLinks {
  const normalize = (path: string) => path.replace(/\/$/, '').replace(/\.html$/, '');
  const normalized = normalize(url.pathname);
  const page = (Object.keys(pagePaths) as PageName[]).find((key) =>
    locales.some((locale) => normalize(pageUrl(key, locale)) === normalized),
  );
  return Object.fromEntries(locales.map((locale) => [locale, pageUrl(page ?? 'home', locale)]));
}
