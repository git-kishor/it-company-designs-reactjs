# Code Ka Kida — website

React implementation of the Code Ka Kida studio website, built from the design system and page references in `../design/stitch_code_ka_kida_website`.

## Pages

- `/` — Home: hero with interactive KidaCommerce/KidaCRM preview, services, products, client outcomes, CTA.
- `/about` — About Us: studio story, engineering principles, leadership, core stack, CTA.
- `/contact` — Contact Us: quote/discovery-call mode switcher, validated forms, direct studio channels, process steps.

## Stack

- React 18 + Vite
- React Router 6 (`/contact?mode=call` deep-links to the discovery-call form)
- Tailwind CSS 3 with the Cobalt & Amber design tokens in `tailwind.config.js`
- Fraunces + Geologica + Azeret Mono (Google Fonts), Material Symbols icons

## Contact forms API

Both contact forms submit to the Express + MySQL backend in `../backend` via `POST /api/contacts`. Point the frontend at it with an env file:

```powershell
Copy-Item .env.example .env
```

```dotenv
VITE_API_URL=http://localhost:4000
```

See `../backend/README.md` for backend setup, the database migration, and the API reference.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173`. Start the backend separately on port 4000.

## Production build

```bash
npm run build
npm run preview
```

## Design notes

- Palette, typography, spacing, radii, motion and tactile offset shadows mirror `code_ka_kida_design_system.md`.
- Photography in `public/images` uses equivalent Unsplash stock (the image URLs in the original design export require a Google sign-in and return an HTML page, not image bytes).
- Cards use 1.5px ink borders with tight offset shadows; buttons lift 1px on hover over 120ms.
- Motion is limited to opacity/transform; `prefers-reduced-motion` disables reveal animations.
