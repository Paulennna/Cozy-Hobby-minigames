// Centers in percent of the uncropped bedroom sketch.
export const roomAspect = 1204 / 1274;
export const spots = {
  lamp: [82, 43, '💡', 'Bedside lamp'],
  sudoku: [16, 34, '📝', 'Sudoku'],
  coloring: [38, 32, '🎨', 'Coloring book'],
  brick: [59, 52, '📱', 'Brick Break'],
  console: [19, 54, '🎮', 'Star Catch'],
  matching: [39, 68, '🎴', 'Matching cards'],
  crochet: [63, 72, '🧶', 'Crochet'],
} as const;
export type Item = keyof typeof spots;
export const isNight = (hour: number) => hour < 6 || hour >= 18;
