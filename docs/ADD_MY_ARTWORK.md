# Asset handoff

Start at the project root. Drop the files below into assets, then open **src/config/artwork.ts** and replace the corresponding null with a literal require. A filename alone does not register a new image with Metro. Existing day.jpg and room.mp3 can be overwritten without changing code.

| File under assets/ | Setting | Export |
|---|---|---|
| art/room/day.jpg | room.day | Already included from Figma layer 20:26 |
| art/room/night.jpg | room.night | Same camera and furniture as day |
| art/room/preview.jpg | room.preview | Optional start cover without text or buttons |
| art/objects/sudoku.png | room.objects.sudoku | Sudoku sheet |
| art/objects/coloring.png | room.objects.coloring | Coloring book cover |
| art/objects/lamp.png | room.objects.lamp | Unlit lamp |
| art/objects/lamp-on.png | room.lampOn | Lit lamp with matching edges |
| art/objects/blackberry.png | room.objects.brick | Phone |
| art/objects/console.png | room.objects.console | Console |
| art/objects/cards.png | room.objects.matching | Deck in the room |
| art/objects/yarn.png | room.objects.crochet | Yarn |
| art/cards/ | cardImages in src/config/artwork.ts | Ten faces and one shared back |
| art/coloring/ | Reserved for future pages | See CUSTOMIZATION.md |
| audio/room.mp3 | App.tsx → useAudioPlayer | Replace the included 24-second instrumental with a loopable MP3 |

For example, change just the relevant lines in their existing objects.

```ts
night: require('../../assets/art/room/night.jpg'),
// Inside room.objects
brick: require('../../assets/art/objects/blackberry.png'),
```

Use the same 440 × 956 frame for all backgrounds, ideally exported at 2× or 3×. Keep the top and bottom clear for controls. Leave interactive objects out of the painted background when supplying separate sprites. The prototype lamp is already painted into the scene. Use transparent PNGs around 156 × 156 for objects and a 3:4 portrait ratio for cards. Keep filenames and capitalization exact. Update accessible labels if the subject changes.

In **src/config/roomLayout.ts**, each entry lists center X, center Y, fallback icon and name. Divide a Figma center coordinate by its frame dimension and multiply by 100. For example, the lamp is at roughly (317,306) or [72,32]. The scene fits inside the screen without cropping. The 52-point touch area moves with the image. Keep targets apart and run npm test after moving them.

Without preview art the welcome screen follows room time. Without night art the app displays day.jpg at its original brightness at all hours. The lamp can use the same base image for both states because the glow is drawn separately. Run npm run bundle:ios to catch misspelled paths.

## Matching cards

Keep the exact filename to replace a PNG. For a different filename update cardImages in src/config/artwork.ts. Each face appears twice in the deck. The originals are 2304 × 3072 with a 3:4 portrait ratio.

| File in assets/art/cards/ | Illustration |
|---|---|
| backofcard.png | Shared patterned back |
| card1.png | Lighthouse |
| card2.png | Apple |
| card3.png | Lemonade |
| card4.png | Star cookies |
| card5.png | Controller |
| card6.png | Berries |
| card7.png | Heart pie |
| card.8.png | Strawberry jam |
| card.9.png | Yarn |
| card.10.png | Croissant |
