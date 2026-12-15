# Separate prototype page

Open [Cozy Game App](https://www.figma.com/design/KMj3DsKzJTid01OsQfa87N/Cozy-Game-App?node-id=0-1) in Figma Desktop with edit access. The connector reached its plan limit before creating the page. The included development plugin creates it locally.

1. Use Plugins → Development → Import plugin from manifest and choose figma/manifest.json from the unzipped project. If your desktop version requires a generated plugin ID, create a new local “Run once” design plugin and copy the supplied code.js into that plugin, keeping its generated manifest.
2. Run **Cozy Games • Room walkthrough** once from Development in the original file. Keep the Main Menu room image layer 20:26 in place. The plugin reads that fill, creates a fresh page called **Cozy Games • Playthrough**, and adds the frames there. Each run creates another page.
3. Select Welcome and press Present. Try Settings → Music → Done, then Start → an object → Play → Back to room. The lamp and coloring book show their selection states.

These are linked screens with illustrative game states. Volume is a visual sample. Sound, time, game rules and scores run in Expo. The plugin uses no network requests. If Figma limits page creation, leave the existing design intact until another page is available.
