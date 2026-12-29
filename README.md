# Rummy and Me

Play Traditional or Bangalore rummy with friends and bots on Web, Android, and iOS.

Native apps are built with [Capacitor 9](https://capacitorjs.com/) using app ID `com.tesarsoft.rummyandme`.

## Containerized Development

All web, Capacitor CLI, and Android build tooling runs inside Docker containers so nothing extra needs to be installed on the host machine.

### Web Dev Server

```bash
docker compose up --build web
```

Open `http://localhost:5173`. Set `PORT=8080` to use another port.

### Build & Sync Native Projects

```bash
# Build web bundle into dist/
docker compose run --rm web npm run build

# Build and sync web assets + plugins into android/ and ios/
docker compose run --rm web npm run cap:sync
```

> **Note:** After changing `package.json` or `package-lock.json`, rebuild the web image and refresh the `rummy_node_modules` volume:
> ```bash
> docker compose down -v && docker compose build web
> ```

### Regenerate App Icons & Splash Screens

Place source images in `assets/` (`icon-only.png`, `icon-foreground.png`, `icon-background.png`, `splash.png`, `splash-dark.png`), then run:

```bash
docker compose run --rm web npm run assets
```

## Android Build (Container)

```bash
# Build the web app and sync Android assets first
docker compose run --rm web npm run cap:sync

# Build a debug APK inside the Android container
docker compose --profile android run --rm --build android
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

To build a release APK or AAB, configure signing credentials (never commit `*.jks`/`*.keystore`) and run `./gradlew assembleRelease` or `./gradlew bundleRelease` inside the `android` service.

## iOS Build (macOS + Xcode)

iOS apps require Xcode on macOS. This repo uses Swift Package Manager (`ios/App/CapApp-SPM`) — CocoaPods is not required.

1. Run `docker compose run --rm web npm run cap:sync` (or `npm run cap:sync` on macOS).
2. Open `ios/App/App.xcodeproj` in Xcode.
3. Select your signing team under **Signing & Capabilities** (bundle ID: `com.tesarsoft.rummyandme`).
4. Choose a simulator or connected device and press **Run** (or **Product → Archive** for TestFlight / App Store).
