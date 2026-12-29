import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/config';
import { articleUrl, type AlternateLinks } from '../i18n/routes';

export async function localizedArticlePaths(collection: 'expeditions' | 'journal' | 'blogs', locale: Locale) {
  const entries = await getCollection('blogs');
  const seen = new Set<string>();
  const translationGroups = new Map<string, AlternateLinks>();

  for (const entry of entries) {
    const { locale: language, slug, translationKey } = entry.data;
    const key = `${language}:${slug}`;
    if (seen.has(key)) throw new Error(`Duplicate ${collection} route: ${key}`);
    seen.add(key);
    const group = translationGroups.get(translationKey) ?? {};
    if (group[language]) throw new Error(`Duplicate ${language} translation: ${translationKey}`);
    group[language] = articleUrl('blogs', language, slug);
    translationGroups.set(translationKey, group);
  }

  return entries.filter((entry) => entry.data.locale === locale && (collection === 'blogs' || (collection === 'expeditions' ? entry.id.startsWith('expeditions/') : entry.id.startsWith('journal/')))).map((entry) => ({
    params: { slug: entry.data.slug },
    props: {
      entry: entry as CollectionEntry<'blogs'>,
      alternates: translationGroups.get(entry.data.translationKey)!,
    },
  }));
}

export async function getBlogs(locale: Locale) {
  const images: Record<string, string> = { acatenango: 'images/acatenango/acatenango-1.webp', pacaya: 'images/pacaya/pacaya-2.webp', ilamatepec: 'images/ilamatepec/crater.webp' };
  return (await getCollection('blogs', ({data}) => data.locale === locale && data.status === 'published'))
    .map(({data}) => ({ ...data, href: articleUrl('blogs', locale, data.slug), image: data.image ?? images[data.slug] }))
    .sort((a,b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}
