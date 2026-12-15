export const cardPairs = [
  'lighthouse',
  'apple',
  'lemonade',
  'cookies',
  'controller',
  'berries',
  'pie',
  'jam',
  'yarn',
  'croissant',
] as const;
export type CardPair = (typeof cardPairs)[number];
