# Chapel of Transformation, FUOYE

Official website for the Chapel of Transformation at the Federal University Oye-Ekiti (FUOYE).

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase

## Run locally

Requirements: Node.js and npm.

```sh
git clone https://github.com/Great-te/ChapelofTransformationFuoye.git
cd ChapelofTransformationFuoye
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Backend

The website uses Supabase for its backend services. Project configuration is managed through environment variables; never commit secret keys or service-role credentials.

## Deployment

The project is deployed through Vercel. Pushes to the connected GitHub branch can trigger a new deployment according to the Vercel project settings.
