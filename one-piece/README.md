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

Routes live in `src/api/apiRoute.ts`. Data comes from `useX` hooks in `src/features/<name>/hooks/`.

## Images

Drop local art into `public/images/`:

- `background.webp`, `logo.png`, `description-photo.png`, `favicon.png`, `icon-192.png`
- `characters/{name}/{name}-iddle.webp` and `{name}-attack.webp` for Straw Hats (WebP, max 1200px)

Hover or focus a Straw Hat card to reveal its bounty and height. On touchscreens, use the pose button. The idle portrait stays visible until the attack image loads. Adjust the crops for each pair in `src/features/character/components/portraitStyles.ts`.

## Search and bookmarks

Press `/` to search across the four catalogs. Open a profile and select Bookmark to add it to `/explore?tab=saved`. The app stores only the entry type and ID in `localStorage` under `grandline.saved`. Bookmarks are specific to the browser and origin. If storage is unavailable, they stay in memory until reload.

## Character portraits

The original API remains the only source of characters, IDs and crew membership.
We match full English names against [OnePieceAPI.com](https://www.onepieceapi.com/documentation) after removing accents, punctuation, spaces and case differences. Names must be unique in both catalogs. The Straw Hats keep their existing local poses.

Lists use local WebP sheets (8 × 8 tiles of 80 px), bundled by Vite with content hashes. A full-size remote image is requested only on a matching character profile, without sending the referring URL. Missing files or ambiguous names keep the icon or initials.

To refresh the sheets manually from this directory, run `node scripts/update-portraits.mjs` with Node 22+ and ImageMagick 7 installed. This downloads the public catalogs and matched artwork once per refresh. Review the generated name index and sheets in `src/features/character/portraits/` together. The script never runs on install, build or page load.

[OnePieceAPI.com](https://www.onepieceapi.com/about) is a noncommercial fan resource. One Piece is the work of Eiichiro Oda. Artwork belongs to its respective rights holders.
