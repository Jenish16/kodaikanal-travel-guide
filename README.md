# Kodaikanal Travel Guide

A polished static React + Vite travel guide for Kodaikanal, including a reusable public guide and a personal Bangalore road-trip companion for 26-29 June 2026.

## Tech stack

- React with Vite
- JavaScript only
- Tailwind CSS
- Leaflet with OpenStreetMap tiles
- Lucide React icons
- Local data files for all itinerary, places, food, stays and practical guide content
- GitHub Actions deployment to GitHub Pages

No backend, database, authentication, paid API, Firebase, Supabase, serverless functions or environment secrets are required.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local Vite URL shown in your terminal.

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the app and deploys `dist` to GitHub Pages when you push to `main`.

In GitHub:

1. Go to repository Settings.
2. Open Pages.
3. Set Source to GitHub Actions.
4. Push to `main` or run the workflow manually.

## GitHub Pages base path

Vite is configured in `vite.config.js` to use:

- `/` for local development.
- `/${repository-name}/` automatically during GitHub Actions.
- `VITE_BASE_PATH` when you want to override it.

For a repository named `kodaikanal`, the deployed base path will be `/kodaikanal/`.

To override manually:

```bash
VITE_BASE_PATH=/your-repo-name/ npm run build
```

Keep the leading and trailing slash.

## Update places and coordinates

Edit `src/data/places.js`.

Each place has editable fields for name, category, day, optional status, latitude, longitude, Google Maps query, practical notes, pros, cons and tags.

If you cannot verify exact coordinates, keep the `googleMapsQuery` accurate and update the coordinates later after checking Google Maps or OpenStreetMap.

## Update food and cafes

Edit `src/data/food.js`.

Food filters are in the `foodFilters` array. Each food record includes rating, reviews, price range, cuisine, route use, coordinates and warning notes.

## Update itinerary and stays

Edit:

- `src/data/itinerary.js` for day-wise stops and packing checklist.
- `src/data/stays.js` for booked stays, addresses, checklists, parking notes and booking links.

Optional stops should remain inline inside the relevant day route.

## Replace images

This repository ships with local generated image assets for place cards, place details and map popups instead of downloaded Google Images photos. This avoids copyright risk while keeping the site visually complete.

To replace them with real images:

1. Add files under `public/images/places`, `public/images/food` or `public/images/stays`.
2. Update the `placeImages` map in `src/data/places.js`, or add an `image` field to the corresponding record.
3. Keep `src/components/PlaceImage.jsx` as the shared renderer with fallback.
4. Record source and attribution in `IMAGE_SOURCES.md`.

Recommended format: optimized WebP or JPG.

## Static/offline-friendly behavior

The itinerary, places, food guide, stays and practical notes are bundled in local JavaScript files, so the core guide renders without runtime APIs. OpenStreetMap map tiles need network access, but the surrounding content still works if tiles fail.

The site does not use localStorage. Temporary UI choices, such as checklist ticks and meal dropdown selections, reset when the page refreshes.
