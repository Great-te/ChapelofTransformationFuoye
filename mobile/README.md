# Chapel of Transformation FUOYE — Flutter app

This Flutter application lives inside the existing Chapel of Transformation website repository. It uses the existing Supabase project and reads public church content from the same tables as the website.

## Requirements

- Flutter stable (Dart 3.4 or newer)
- Android Studio / Android SDK for Android builds
- Xcode on macOS for iOS and macOS builds

## Run locally

From this directory:

```bash
flutter create --platforms=android,ios,windows,macos,linux .
flutter pub get
flutter run
```

The project URL and public (publishable/anon) key are configured in `lib/config/app_config.dart`. They are public client credentials; never put a Supabase service-role or secret key in this app.

## Build

```bash
flutter build apk --release
flutter build appbundle --release
flutter build windows --release
flutter build linux --release
```

On a Mac with Xcode:

```bash
flutter build ios --release --no-codesign
flutter build macos --release
```

For Google Play, configure a private upload keystore and signing values in CI before publishing. The workflow currently creates unsigned/release artifacts for testing; it does not publish to app stores.

## Features

- Home dashboard with live church content
- Events and announcements
- Campus branches and service schedules
- Leaders, gallery and downloadable resource links
- Refreshable data from Supabase
- Responsive Material 3 interface with Chapel blue and gold branding

The app only reads public content. Admin editing remains on the protected website dashboard.
