# Ghost Courier for iPhone and iPad

Expo SDK 58 project. The native app bundles all three routes, the artwork, music, scoring, hearts, and translucent touch controls. Hold the Lantern joystick to move, and tap Jump or Slip. You can also use the original one-thumb gestures above the controls. Once installed, it plays offline.

## From the VS Code terminal

Open the extracted Ghost-Courier-iOS folder in VS Code. With Node.js 24 LTS (24.3 or later), install its dependencies:

```powershell
npm ci
```

For a browser-only preview, open the file game/index.html. Edit files under game/ for art, music, or gameplay changes. The app packages those files automatically on install and on npm start.

## Install on an iPhone or iPad from Windows

An Expo account and paid Apple Developer membership are needed for the internal iOS build. Run these commands interactively from the same folder:

```powershell
npx eas-cli@latest login
npx eas-cli@latest device:create
npx eas-cli@latest build --platform ios --profile preview
```

Register each iPhone and iPad using the registration link from the second command. EAS can link this folder to your Expo project and set up signing when you run the build. Install the build using the link or QR code on the completed EAS build page.

## App Store and TestFlight

The production profile is separate from the internal testing profile. Use `npx eas-cli@latest build --platform ios --profile production` when you are ready to make a signed App Store build. No build or submission has been started.

The bundle identifier is com.dibellointeractive.ghostcourier. Change ios.bundleIdentifier in app.json before signing if you already use a different identifier for this app.

## Spirit shots and music

Collect the glowing Spirit Orb on each route for five shots. Tap Shoot (or press Z) to fire in the direction you face. The iOS app plays its soundtrack through native audio with Silent mode playback enabled. Use the in-game Music button to mute it.

## Special stage: The Phantom Maze

Complete the six normal routes and choose **Enter the Phantom Maze** after the last delivery. For quick testing, select **Special stage · The Phantom Maze (Testing)** from the dispatch testing menu. Swipe on the maze, use the original lantern joystick, or use arrow keys/WASD. Collect all 127 souls, then return to the mailbox. Four power orbs grant eight seconds of enemy-defeating power. Losing a heart preserves collected souls; losing all three hearts allows a full maze retry. The special stage includes its own original arcade-style music. The existing six route definitions are unchanged.

Run `node scripts/test-maze.cjs` from the project root for the simulated gameplay checks. Run `npm run bundle:game` before starting Expo; use `npx expo start --tunnel --clear` for testing on a different network.
