# Portfolio

Web personal de Andrea Mangas y, en el mismo repo, un explorador de One Piece. Las dos apps son frontend en React, TypeScript y Vite.

El portfolio está desplegado en [portfolio-six-lovat-76.vercel.app](https://portfolio-six-lovat-76.vercel.app/). El explorador de One Piece, en [one-piece-landing.vercel.app](https://one-piece-landing.vercel.app/).

## Proyectos

| Carpeta | Qué es |
| --- | --- |
| [`portfolio-andrea/`](portfolio-andrea/) | Portfolio personal: experiencia, proyectos, intereses y multimedia. |
| [`one-piece/`](one-piece/) | Explorador de personajes, tripulaciones, frutas del diablo y más, con la API pública de [api-onepiece.com](https://api-onepiece.com/en/documentation). |

Cada carpeta tiene su propio `package.json` y su README. Abajo queda un resumen para arrancarlos.

## portfolio-andrea

Muestra secciones de experiencia, proyectos, contacto e ingeniería multimedia. El contenido (proyectos, skills, textos) se edita sobre todo en `src/features/projects/services/data.ts` y en las vistas de `src/features/*/view` y `src/features/*/components`.

**Stack:** React 18.3, TypeScript 5.5, Vite 5.4, Tailwind CSS 3.4, React Router 7, Mantine 7, Framer Motion, Recharts, Embla Carousel, Tabler Icons, dayjs. El README de la carpeta recomienda pnpm.

```bash
cd portfolio-andrea
pnpm install
pnpm dev
```

Vite sirve en [http://localhost:5173](http://localhost:5173) por defecto.

Scripts: `pnpm dev`, `pnpm build` (`tsc -b && vite build`), `pnpm preview`, `pnpm lint`. Para un deploy, el comando de build es `pnpm build` y la carpeta de salida es `dist`.

```
portfolio-andrea/src/
├── components/          # header, footer, cards, plantillas
├── features/
│   ├── about-me/
│   ├── contact/
│   ├── look-into-it/
│   └── projects/        # datos y vistas de proyectos
├── layouts/
├── pages/               # main, experience, coding-design, multimedia-engineering, contact
└── styles/
```

No hay variables de entorno en este subproyecto.

### CV descargable

Los botones de «Download CV» leen una sola ruta: `site.cv.href` en `portfolio-andrea/src/config/site.ts` (por defecto `/cv/AndreaMangas_CV.pdf`, es decir, `portfolio-andrea/public/cv/AndreaMangas_CV.pdf`).

- **Este repo es público**: sube solo una versión del CV sin teléfono, dirección, código postal ni fecha de nacimiento.
- Para cambiarlo, sustituye el PDF en `public/cv/` (mismo nombre) o cambia `href` y `fileName` en `site.ts`.
- Si pones `href: null`, todos los botones de CV desaparecen de la web.
- Los CV antiguos (`AndreaMangas_2025.pdf`, `CV_AndreaMangas.pdf`) se borraron del árbol, pero siguen en el historial de git.

## one-piece

Frontend para explorar personajes, tripulaciones, frutas del diablo y haki, con hooks por feature y rutas de detalle. Usa la API en `https://api.api-onepiece.com/v2`. Las rutas están en `src/api/apiRoute.ts`.

**Stack:** React 18.3, TypeScript, Vite 5.4, Tailwind CSS 3.4, Axios, React Query 3, React Router 7, Embla Carousel. Gestor declarado: pnpm 10.20.0.

```bash
cd one-piece
pnpm install
pnpm dev
```

Scripts: `pnpm dev`, `pnpm build`, `pnpm preview`.

### Variable de entorno (opcional)

| Variable | Para qué |
| --- | --- |
| `VITE_API_BASE` | Base de la API. Si no la defines, el proyecto documenta `https://api.api-onepiece.com/v2`. |

Imágenes locales en `public/images/` (`background.png`, `logo.png`, etc., y arte de los Mugiwara en `characters/{name}/`). Si falta un archivo, hay placeholders.

## Estructura del repo

```
portfolio/
├── portfolio-andrea/
├── one-piece/
└── README.md
```

## Estado

Repo de portfolio en activo (último push en septiembre de 2026). El README de la raíz era solo una línea; este lo sustituye y resume los dos README de las subcarpetas.
