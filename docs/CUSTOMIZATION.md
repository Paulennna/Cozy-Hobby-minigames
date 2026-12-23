# How the app works

App.tsx owns the active activity and expo-audio player. RoomScreen remains mounted so it remembers the lamp, selected item and menu state while another screen is visible. The device clock is checked on mount, every 30 seconds and when app state changes. Change isNight in src/config/roomLayout.ts to adjust the 06:00 to 18:00 local daytime window. Colors are in src/config/theme.ts. The display face is Irish Grover from the Expo Google Fonts package.

## Sudoku

src/games/sudoku.ts stores one 81-character puzzle in row order. A zero means empty. A new game shuffles the digits with Fisher–Yates, optionally swaps rows with columns by transposing the board, and optionally rotates it 180°. These operations preserve all Sudoku constraints and the unique solution. Variations have the same underlying difficulty. To add difficulty levels, supply additional validated seeds.

For a zero-based cell i, the row is floor(i / 9), column is i modulo 9 and the box is given by floor(i / 27) and floor((i modulo 9) / 3). Two different cells sharing a row, column or box cannot have the same nonzero value. The game solves the original clues once using forced moves. Correct entries appear green and mistakes appear red, even without duplicates. Hint fills the selected square, or fixes a mistake or fills a blank if the selection is correct. Undo reverses entries, erasures and hints until the puzzle is complete.

The automated test fills only cells with exactly one legal digit. Reaching a full valid grid by forced moves proves this puzzle has a unique solution. A future harder puzzle might need more advanced techniques or a solution-counting solver in its test.

## Arcade and matching

src/games/arcade.ts advances a 300-unit board at 120 steps per simulated second. Arcade.tsx scales touch coordinates to that board, caps long frame gaps and pauses on backgrounding. Drag anywhere across the board. In Brick Break, paddle impact position steers the rebound. Clear all 24 bricks. In Star Catch, catch 10 stars as their speed increases. Three misses end either game. Replay resets the round.

Matching shuffles ten pairs, keeps matches and hides mismatches after 900 ms. A round identifier protects replays from old timers. Change the delay and crochet goals in src/config/gameSettings.ts.

## Coloring next

The book currently highlights and displays a coming-soon message. Store line art in assets/art/coloring. For tap-to-fill, export closed SVG regions with stable IDs. A flattened PNG alone has no region IDs. Add a screen with a palette and a map of region IDs to colors, register it in App.tsx and remove the coloring exclusions in RoomScreen once the screen exists. Test returning to the room and decide whether to save progress.
