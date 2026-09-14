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

Missing files fall back to placeholders.
