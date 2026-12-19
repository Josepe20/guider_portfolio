import type { Locale } from '../i18n/config';
import { articleUrl } from '../i18n/routes';
import { useTranslations } from '../i18n/ui';

export const EXPEDITION_TONES = ['acatenango', 'pacaya', 'tajumulco', 'tolima'] as const;

export type ExpeditionTone = (typeof EXPEDITION_TONES)[number];

export interface ExpeditionSummary {
  name: string;
  location: string;
  tone: ExpeditionTone;
  href?: string;
  image?: string;
}

export function getExpeditions(locale: Locale): readonly ExpeditionSummary[] {
  const t = useTranslations(locale);
  return [
    {
      name: 'ACATENANGO',
      location: t('expedition.volcanoes'),
      tone: 'acatenango',
      href: articleUrl('expeditions', locale, 'acatenango'),
      image: 'images/acatenango/acatenango-1.webp',
    },
    {
      name: 'PACAYA',
      location: t('expedition.volcanoes'),
      tone: 'pacaya',
      href: articleUrl('expeditions', locale, 'pacaya'),
      image: 'images/pacaya/pacaya-2.webp',
    },
    { name: 'TAJUMULCO', location: t('expedition.highMountain'), tone: 'tajumulco' },
    { name: 'NEVADO DEL TOLIMA', location: t('expedition.soon'), tone: 'tolima' },
  ];

}
