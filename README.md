# Chapel of Transformation, FUOYE — 2027

Official website and companion mobile/desktop app for the Chapel of Transformation at the Federal University Oye-Ekiti (FUOYE).

## 2027 website experience\n\nThe website includes an interactive Chapel Assistant for common questions about service times, campus locations, joining the fellowship, upcoming events, resources, and contact information. The assistant reads published service, branch, and event information from Supabase where available and directs personal or pastoral requests to the Chapel team. It is an FAQ assistant, not a substitute for pastoral care or a general-purpose AI chatbot.\n\nThe website footer displays the current year automatically.\n\n## Project structure

- Website: React, TypeScript, Vite, Tailwind CSS and Supabase (repository root).
- Flutter app: `mobile/` (Android, iOS, Windows, macOS and Linux).
- Build automation: `.github/workflows/flutter-build.yml`.

## Run the website locally

Requirements: Node.js and npm.

```sh
git clone https://github.com/Great-te/ChapelofTransformationFuoye.git
cd ChapelofTransformationFuoye
npm install
npm run dev
```

Build the website:

```sh
npm run build
```

## Run the Flutter app locally

Install the Flutter SDK and the platform toolchain required by your operating system. Then:

```sh
cd mobile
flutter pub get
flutter run
```

See [mobile/README.md](mobile/README.md) for app configuration and platform-specific setup.

## Automated app builds

GitHub Actions runs the Flutter workflow when files in `mobile/` or the workflow change, and it can also be started manually from the repository's **Actions** tab.

The workflow uploads build artifacts for:
- Android APK and Android App Bundle (AAB).
- Windows desktop.
- Linux desktop.
- iOS (unsigned build) and macOS.

To download an artifact, open **GitHub → Actions → Chapel Flutter Builds**, select a successful run, and download the artifact shown at the bottom of the run page.

Notes:
- Install the APK directly on a compatible Android device.
- Use the AAB for Google Play submission.
- The iOS build is unsigned; App Store distribution requires Apple signing credentials and an Apple Developer account.
- iOS and macOS builds run on a macOS GitHub Actions runner.

## Backend and security

The website and app use the Chapel Supabase project for shared content. Configure public client settings through the app's documented configuration and the website's environment variables.

Never commit passwords, Resend keys, Supabase service-role keys, signing certificates, or other private credentials. Use Supabase secrets or GitHub Actions secrets for private values. Public client keys are not substitutes for service-role credentials.

## Admin dashboard

Authorised Chapel administrators can manage website content from the website's admin dashboard. Access is controlled by the Supabase `user_roles` table and the database's Row Level Security policies. Do not grant administrator access to an account unless it is authorised by the Chapel.

## Contact messages

Website contact submissions are stored in Supabase. Email notifications require the `RESEND_API_KEY` secret to be configured for the `contact-messages` Edge Function.

## Deployment

The website is deployed through Vercel. Pushes to the connected GitHub branch can trigger a new deployment according to the Vercel project settings. Flutter build artifacts are produced separately by GitHub Actions.


## Administrator sign-in

The dashboard accepts only these authorised email addresses:

- greatmediaenterprise@gmail.com
- okohgreatosebike@gmail.com
- CotFuoye@gmail.com

Phone-number sign-in is disabled. The CotFuoye@gmail.com account must first be created in Supabase Authentication and assigned the `admin` role in `public.user_roles`. Passwords are entered at sign-in and must never be committed to this repository.
