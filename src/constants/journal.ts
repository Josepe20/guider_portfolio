import type { Locale } from '../i18n/config';
import { useTranslations } from '../i18n/ui';
import { articleUrl } from '../i18n/routes';

export interface JournalEntrySummary {
  category: string;
  title: string;
  href?: string;
}

export function getJournalEntries(locale: Locale): readonly JournalEntrySummary[] {
  const t = useTranslations(locale);
  return [
    {
      category: t('journal.packingCategory'),
      title: t('journal.packingTitle'),
      href: articleUrl('journal', locale, locale === 'es' ? 'que-llevo-en-mi-mochila' : 'what-i-carry-in-my-hiking-backpack'),
    },
    { category: t('journal.dawnCategory'), title: t('journal.dawnTitle') },
    { category: t('journal.firstCategory'), title: t('journal.firstTitle') },
  ];

}
