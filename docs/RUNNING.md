# Xcode and Simulator

## First launch

Install Node 24 LTS, open Xcode once to complete setup, and install an iOS simulator runtime under Xcode Settings → Components. Open the unzipped folder. In Xcode select package.json and choose File → Open Terminal at Location. Run these lines in Terminal from the folder containing App.tsx.

```sh
npm ci
npx expo run:ios
```

Expo generates ios/ on first build, installs pods, compiles the app and starts Metro. Choose a simulator with `npx expo run:ios --device` if necessary. To work in Xcode itself, open the generated .xcworkspace inside ios/ and select an iPhone simulator. Opening app.json alone only shows configuration.

For later TypeScript edits keep Metro running. If stopped, use `npx expo start` and open the installed Cozy Room app in Simulator. For stale images try `npx expo start --clear`. Rebuild after changing native modules. If you see “Unknown command expo” check that you typed npx. Keep expo-asset on SDK 57 for expo-audio compatibility. Avoid forced npm upgrades.

## Updating an existing iOS build

If UIKit reports that UIScene is required, stop Metro with Control+C and close the project in Xcode. In the Git clone on the cozy-interactive-room branch, run the following. Back up any hand-edited native files first since prebuild can regenerate ios/.

```sh
git pull --ff-only
npx expo prebuild --platform ios
npx expo run:ios
```

The local plugin in plugins/withIosSceneLifecycle.js registers Expo's scene delegate and lets it start React when the window connects. Keep the plugin entry in app.json. A JavaScript reload alone cannot change the installed app's native lifecycle.
