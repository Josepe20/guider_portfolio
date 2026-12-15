import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/config';
import { articleUrl, type AlternateLinks } from '../i18n/routes';

export async function localizedArticlePaths<C extends 'expeditions' | 'journal'>(collection: C, locale: Locale) {
  const entries = await getCollection(collection);
  const seen = new Set<string>();
  const translationGroups = new Map<string, AlternateLinks>();

  for (const entry of entries) {
    const { locale: language, slug, translationKey } = entry.data;
    const key = `${language}:${slug}`;
    if (seen.has(key)) throw new Error(`Duplicate ${collection} route: ${key}`);
    seen.add(key);
    const group = translationGroups.get(translationKey) ?? {};
    if (group[language]) throw new Error(`Duplicate ${language} translation: ${translationKey}`);
    group[language] = articleUrl(collection, language, slug);
    translationGroups.set(translationKey, group);
  }

  return entries.filter((entry) => entry.data.locale === locale).map((entry) => ({
    params: { slug: entry.data.slug },
    props: {
      entry: entry as CollectionEntry<C>,
      alternates: translationGroups.get(entry.data.translationKey)!,
    },
  }));
}
