# One Piece Character Explorer

Frontend that explores One Piece characters, crews, Devil Fruits, and ships. Built with Vite + React + TailwindCSS. Uses the public API at [api-onepiece.com](https://api-onepiece.com/en/documentation).

Live: https://one-piece-landing.vercel.app/

## Stack

- React 18 + TypeScript
- Vite
- TailwindCSS
- Axios + React Query
- React Router
- Embla Carousel

## Install (macOS)

```bash
cd one-piece
pnpm install
pnpm dev
```

## Scripts

- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm preview` — serve the `dist/` folder locally

## API

Base URL: `https://api.api-onepiece.com/v2`

Optional `.env`:

```
VITE_API_BASE=https://api.api-onepiece.com/v2
```

Rutas en `src/api/apiRoute.ts`. Datos vía hooks `useX` en `src/features/<nombre>/hooks/`.

## Images

Drop local art into `public/images/`:

- `background.png`, `logo.png`, `description-photo.png`, `treasure.png`
- `characters/{name}/{name}-iddle.png` and `{name}-attack.png` for Straw Hats

Hover or focus a Straw Hat card to reveal its bounty and height. On touchscreens, use the pose button. The idle portrait stays visible until the attack image loads. Adjust the crops for each pair in `src/features/character/components/portraitStyles.ts`.

## Search and bookmarks

Press `/` to search across the four catalogs. Open a profile and select Bookmark to add it to `/explore?tab=saved`. The app stores only the entry type and ID in `localStorage` under `grandline.saved`. Bookmarks are specific to the browser and origin. If storage is unavailable, they stay in memory until reload.
