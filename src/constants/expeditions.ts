export const EXPEDITION_TONES = ['acatenango', 'tajumulco', 'tolima'] as const;

export type ExpeditionTone = (typeof EXPEDITION_TONES)[number];

export interface ExpeditionSummary {
  name: string;
  location: string;
  tone: ExpeditionTone;
}

export const EXPEDITIONS: readonly ExpeditionSummary[] = [
  { name: 'ACATENANGO', location: 'Guatemala • Volcanes', tone: 'acatenango' },
  { name: 'TAJUMULCO', location: 'Guatemala • Alta montaña', tone: 'tajumulco' },
  { name: 'NEVADO DEL TOLIMA', location: 'Colombia • Próximamente', tone: 'tolima' },
];
