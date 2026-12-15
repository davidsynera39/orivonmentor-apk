# Building the Orivon Android APK

The app is the web app in `../public` wrapped with Capacitor. The Android project is already generated in `android/`.

## Before you build
1. **Deploy the updated server** (`server/` changed: app login tokens + CORS). Without it the app can't sign in.
2. **Set your server address** in `../public/config.js` (`apiBase`, currently `https://orivonmentor.com`).

## Cloud build (no Android tools needed)
Push the project to GitHub, then Actions > **Build Android APK** > Run workflow. Download `orivon-apk` (contains `app-debug.apk`) from the finished run.

## Build on your computer
Needs Node 22+, JDK 21, Android Studio (for the SDK).
```
cd mobile
npm install
npm run build:debug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

## If the web app is in a different repo
Set `WEB_DIR` to that repo's `public` folder when syncing, e.g. `WEB_DIR=../orivon-web/public npm run sync`. In GitHub Actions, check out the web repo into a folder and set the same variable on the `npm run sync` step.

After any change in `public/`, run `npm run sync` (or rebuild) so the app picks it up.
