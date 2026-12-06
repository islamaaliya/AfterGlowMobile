# AfterGlow Mobile

An Android-first React Native + Expo companion to
[AfterGlow Web](https://github.com/islamaaliya/AfterGlow). It includes mood
check-ins, seven rotating kindness checklists, gentle movement timers, breathing
and meditation, journaling, and India/international support resources.

This is a wellbeing prototype, not a medical device, diagnostic tool, treatment,
or monitored crisis service. Content still requires clinical review.

## Where the mobile app is deployed

- **Source:** this GitHub repository.
- **Build service:** Expo Build (EAS Build), after you connect your Expo account.
- **Personal testing:** install the APK from the Expo build's download link on
  your Android phone. This app is installed on the phone, not hosted on Azure.
- **Public distribution:** submit a production AAB through Google Play Console.
  A Play developer account, store listing, privacy/data-safety declarations,
  signing configuration, and any required testing/review are separate steps.
- **Existing website:** https://afterglow-care-a7d42.azurewebsites.net/ remains
  unchanged. It does not provide a mobile backend or synchronize journals.

No APK/AAB has been built, Expo project registered, signing credentials
uploaded, OTA update service configured, or Play Store submission performed.

## Develop without Android Studio

Use an Expo-supported Node.js version (SDK 58 requires Node 22.13 or newer),
VS Code, and a physical Android phone:

```powershell
npm ci
npx expo start --go
```

Install the matching SDK's Expo Go on the phone and scan the terminal QR code.
The computer and phone normally need the same network. Expo Go is a development
container, not your standalone Android app. Do not press `A` to launch an
emulator: that workflow requires Android tooling.

The configured native modules are supported in Expo Go for SDK 58. If your
Expo Go version does not support this SDK, use a development build instead.
Custom native modules or native configuration changes require a new build.

## Build an installable APK in the cloud

These commands upload the project to Expo. Review your Expo account, build
limits/pricing, app package identifier and signing choices before running them.

```powershell
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform android --profile preview
```

`eas init` links this repo to your own Expo project and adds its project ID.
Review and commit the configuration it updates. EAS can manage your Android
keystore, or you can provide your own. Keep signing credentials private and
retain access to them for future releases.

The `preview` profile in `eas.json` produces an APK for direct installation.
Open the build download link on your Android phone, download the APK and allow
installation from that source when Android requests it.

For a native development client:

```powershell
npx eas-cli@latest build --platform android --profile development
npx expo start --dev-client
```

Install the development APK first. No local Android Studio or emulator is
needed for either cloud build.

## Google Play release

The configured package ID is `com.islamaaliya.afterglow`. Confirm its ownership
and uniqueness before your first release; changing it later creates a different
Android app.

```powershell
npx eas-cli@latest build --platform android --profile production
```

The `production` profile builds an AAB, not a directly installable APK. Upload it
to Play Console (start with internal testing). Complete store requirements and
clinical/privacy review before distributing this mental-health app publicly.
Replace the scaffold app icons before a store release.

## Validation

```powershell
npm run typecheck
npm run lint
npm test
npm run export:android
npm run export:web
```

The Android export checks Metro bundling; it does **not** compile an APK or
prove device-specific behaviour. The optional web target is for UI smoke
testing, not a replacement for Android verification. Test native calls, sharing,
keyboard behaviour, device storage, app background/foreground transitions,
accessibility and midnight rotation on a physical phone before release.

The Expo compatibility service recommended not-yet-published patch versions
of FileSystem/Router during setup. This project uses the published SDK 58
patches from the installed Expo package's compatibility manifest. Do not
blindly apply an incompatible upgrade or `npm audit fix --force`.

Dependency installation reported build-tool security advisories, including
Windows `cross-spawn` command-injection advisories. A patched 7.1.1 package
was not published at setup time. Recheck `npm audit` and Expo-compatible fixes
before any production release; this project is not certified security-clean.

## Structure and data

- `src/app`: Expo Router screens and native tab navigation.
- `src/components`: accessible native UI and help/privacy modals.
- `src/content`: curated content, copied from web commit `cbc732b`.
- `src/lib`: platform-independent state/checklist logic, serialized device
  persistence, and native link/clipboard/export adapters.
- `src/hooks`: app session and native lifecycle-aware timers.

The content/rotation code is vendored into this independent repo so it builds
without a checkout of the web repo. Changes are not automatically synchronized
between repositories; review and port shared fixes explicitly.

Journals are memory-only by default. Android may close the app without warning,
so export or explicitly enable device saving to retain entries. Optional
AsyncStorage persistence is **unencrypted**, not password-protected, and
disabled by default. Native Android backup is disabled. Drafts are never
persisted. No journal content is sent to Azure, analytics, or a remote server.

The mobile storage key is `afterglow-mobile-v2`; browser journals do not
automatically transfer. Daily assignments snapshot content and completion,
stay stable for a date, and refresh on local midnight or app resume. Background
timers are not promised to execute while Android suspends the app.

Journal export uses the Android share sheet and plain text. Share only with
destinations you trust; app deletion cannot delete copies sent to other apps.
Resource links open external providers with their own privacy policies.
