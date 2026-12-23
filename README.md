# Cozy Games

An Expo SDK 57 game for portrait iPhones. Open Terminal in the folder containing this file on a Mac with Xcode, an iOS Simulator runtime and Node 24.

```sh
npm ci
npx expo run:ios
```

Use **npx** for the second command. [Xcode setup and merging a local copy](docs/RUNNING.md) covers rebuilding and the scene lifecycle plugin.

## What changed since the room prototype

- Start previews the room. Settings at the upper right controls the included music loop. The bedroom uses the original sketch. Brick Break switches scenery with local time.
- On iPhone, spread two fingers on the room to zoom up to 3×. Drag to explore, pinch inward or tap **Fit** to reset. In Simulator, hold Option while dragging to pinch.
- Tap an object to highlight it and see its activity. Confirm with **Choose a game**. The lamp toggles immediately. The coloring book previews an upcoming activity.
- The paper opens Sudoku, the phone opens Brick Break and the controller opens Star Catch. Matching and crochet remain playable.
- Returning to the room ends the current round. Each win earns one star, including replay wins. Stars, music settings and lamp state last until the app closes. No account or server is required.

## Work on the next version

1. [Replace room, object, card and music assets](docs/ADD_MY_ARTWORK.md). The day image comes from Main Menu in the linked Figma file. Confirm artwork rights before distribution.
2. [Understand Sudoku, arcade rules and how to add coloring](docs/CUSTOMIZATION.md).
3. [Generate a separate Figma walkthrough](docs/FIGMA.md).
4. [Run checks and play through the simulator checklist](docs/TESTING.md).

Expo runs the game independently of Figma. Keep the app and design in sync manually when changing positions, controls or art.
