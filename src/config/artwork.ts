import type { ImageSourcePropType } from 'react-native';
import type { Item } from './roomLayout';
import type { CardPair } from './cardPairs';
export type ArtworkItem = {
  image: ImageSourcePropType | null;
  emoji: string;
  label: string;
};
type Source = ImageSourcePropType | null;
export const menuArt: Record<'start' | 'choose' | 'settings' | 'back', Source> = {
  start: require('../../assets/art/menu/start.png'),
  choose: require('../../assets/art/menu/choose.png'),
  settings: require('../../assets/art/menu/settings.png'),
  back: require('../../assets/art/menu/back.png'),
};
// Add files first. Replace null with a literal require, as shown for day.
export const room: {
  day: ImageSourcePropType;
  night: Source;
  preview: Source;
  lampOn: Source;
  objects: Record<Item, Source>;
} = {
  day: require('../../assets/art/room/draft.jpg'),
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
const cardImages: Record<CardPair | 'back', ImageSourcePropType> = {
  back: require('../../assets/art/cards/backofcard.png'),
  lighthouse: require('../../assets/art/cards/card1.png'),
  apple: require('../../assets/art/cards/card2.png'),
  lemonade: require('../../assets/art/cards/card3.png'),
  cookies: require('../../assets/art/cards/card4.png'),
  controller: require('../../assets/art/cards/card5.png'),
  berries: require('../../assets/art/cards/card6.png'),
  pie: require('../../assets/art/cards/card7.png'),
  jam: require('../../assets/art/cards/card.8.png'),
  yarn: require('../../assets/art/cards/card.9.png'),
  croissant: require('../../assets/art/cards/card.10.png'),
};
function card(id: CardPair | 'back', emoji: string, label: string): ArtworkItem {
  return { image: cardImages[id], emoji, label };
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
