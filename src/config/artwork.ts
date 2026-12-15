/// <reference types="expo/types/metro-require" />
import type { ImageSourcePropType } from 'react-native';
import type { Item } from './roomLayout';
import type { CardPair } from './cardPairs';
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
// Metro includes supported files in this folder even when only some art is ready.
const images = require.context(
  '../../assets/art/cards',
  false,
  /\.(png|jpe?g|webp)$/i,
);
function card(
  id: CardPair | 'back',
  emoji: string,
  label: string,
): ArtworkItem {
  const path = images
    .keys()
    .find((key) => key.slice(2, key.lastIndexOf('.')).toLowerCase() === id);
  return { image: path ? images(path) : null, emoji, label };
}
export const artwork = {
  back: card('back', '✿', 'Cozy'),
  cards: {
    lighthouse: card('lighthouse', '🌅', 'Lighthouse'),
    apple: card('apple', '🍎', 'Apple'),
    lemonade: card('lemonade', '🍋', 'Lemonade'),
    cookies: card('cookies', '⭐', 'Star cookies'),
    controller: card('controller', '🎮', 'Controller'),
    berries: card('berries', '🍓', 'Berries'),
    pie: card('pie', '🥧', 'Heart pie'),
    jam: card('jam', '🫙', 'Strawberry jam'),
    yarn: card('yarn', '🧶', 'Yarn'),
    croissant: card('croissant', '🥐', 'Croissant'),
  } satisfies Record<CardPair, ArtworkItem>,
};
