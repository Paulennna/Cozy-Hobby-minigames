# Verification

From the project root run these after npm ci.

```sh
npm run typecheck
npm test
npm run bundle:ios
node --check figma/code.js
```

The tests cover matching, crochet, time boundaries, target spacing, Sudoku and arcade updates. The export checks Metro resolution and embedded assets. A Mac with Xcode is needed for the native build.

## Simulator checklist

- Start with npx expo run:ios. Check the preview and right-side Settings. Listen past 24 seconds, toggle music, try both volume bounds and verify the setting survives game changes. Check Mac audio and simulator silent mode if necessary.
- Test at 05:59, 06:00, 17:59 and 18:00 local time or temporarily substitute those hours in nightNow. Restore the device clock code afterwards. Background and reopen the app.
- Try a small and a tall iPhone. Verify the lamp glow, coloring message, selected labels and Play controls. Return Home.
- Try changing a fixed Sudoku clue, enter duplicates, erase, finish a board and start another.
- Break bricks near an edge, miss three times and replay. Catch ten stars. Pause each arcade game and return to the room mid-round.
- Restart matching during a mismatch, find all pairs and finish crochet. Check each new image on day and night backgrounds.
- Follow FIGMA.md and confirm the original page remains unchanged.
