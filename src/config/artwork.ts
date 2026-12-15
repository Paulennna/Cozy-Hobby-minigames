import type { ImageSourcePropType } from 'react-native';
import type { Item } from './roomLayout';
export type CardPair = 'flower' | 'tea' | 'yarn';
export type ArtworkItem = {
  image: ImageSourcePropType | null;
  emoji: string;
  label: string;
};
type Source = ImageSourcePropType | null;
// Add files first. Replace null with a literal require, as shown for day.
export const room: {
  day: ImageSourcePropType;
  night: Source;
  preview: Source;
  lampOn: Source;
  objects: Record<Item, Source>;
} = {
  day: require('../../assets/art/room/day.jpg'),
  night: null,
  preview: null,
  lampOn: null,
  objects: {
    sudoku: null,
    coloring: null,
    lamp: null,
    brick: null,
    console: null,
    matching: null,
    crochet: null,
  },
};
export const artwork: { cards: Record<CardPair, ArtworkItem> } = {
  cards: {
    flower: { image: null, emoji: '🌼', label: 'Flower' },
    tea: { image: null, emoji: '🍵', label: 'Tea' },
    yarn: { image: null, emoji: '🧶', label: 'Yarn' },
  },
};
