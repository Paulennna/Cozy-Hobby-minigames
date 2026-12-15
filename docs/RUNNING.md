# Xcode and Simulator

## First launch

Install Node 24 LTS, open Xcode once to complete setup, and install an iOS simulator runtime under Xcode Settings → Components. Open the unzipped folder. In Xcode select package.json and choose File → Open Terminal at Location. Run these lines in Terminal from the folder containing App.tsx.

```sh
npm ci
npx expo run:ios
```

Expo generates ios/ on first build, installs pods, compiles the app and starts Metro. Choose a simulator with `npx expo run:ios --device` if necessary. To work in Xcode itself, open the generated .xcworkspace inside ios/ and select an iPhone simulator. Opening app.json alone only shows configuration.

For later TypeScript edits keep Metro running. If stopped, use `npx expo start` and open the installed Cozy Room app in Simulator. For stale images try `npx expo start --clear`. Rebuild after changing native modules. If you see “Unknown command expo” check that you typed npx. Keep expo-asset on SDK 57 for expo-audio compatibility. Avoid forced npm upgrades.

## Keeping work on your Mac

This version starts from Paulennna/Cozy-Hobby-minigames main at e3aa366. Your Xcode screenshot showed ./plugins/withIosSceneLifecycle. That file and its app.json entry were absent from this GitHub revision. Keep your existing folder intact. Try the new folder separately first.

To merge, commit or back up local work first. Compare App.tsx, src, tests, assets, docs, figma, package.json, package-lock.json and app.json. Bring over the dependency files together if you haven't made separate dependency changes. Keep your own plugins directory and the scene lifecycle entry in the same expo.plugins array as the supplied audio, font and asset entries. Only reference a plugin if its file exists. Preserve your signing and bundle ID settings. Retire the old MainMenuScreen and RoomObject files when replacing src, since RoomScreen now handles both. Run npm ci again.

If ios/ already exists, back up native changes and review the changes produced by `npx expo prebuild --platform ios` before building again. Avoid --clean when keeping manual native work.
