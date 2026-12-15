import type { Locale } from '../i18n/config';
import { useTranslations } from '../i18n/ui';

export interface JournalEntrySummary {
  category: string;
  title: string;
}

export function getJournalEntries(locale: Locale): readonly JournalEntrySummary[] {
  const t = useTranslations(locale);
  return [
    { category: t('journal.packingCategory'), title: t('journal.packingTitle') },
    { category: t('journal.dawnCategory'), title: t('journal.dawnTitle') },
    { category: t('journal.firstCategory'), title: t('journal.firstTitle') },
  ];

}
