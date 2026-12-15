// Centers in percent of the 440 × 956 illustration, measured from top left.
export const spots = {
  lamp: [72, 32, '💡', 'Desk lamp'],
  sudoku: [46, 37, '📝', 'Sudoku'],
  coloring: [25, 29, '🎨', 'Coloring book'],
  brick: [83, 46, '📱', 'BlackBerry · Brick Break'],
  console: [58, 57, '🎮', 'Console · Star Catch'],
  matching: [32, 68, '🎴', 'Matching cards'],
  crochet: [80, 72, '🧶', 'Crochet'],
} as const;
export type Item = keyof typeof spots;
export const isNight = (hour: number) => hour < 6 || hour >= 18;
