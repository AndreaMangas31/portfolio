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

Portada de una sola página (hero con selector de poses, proyectos, sobre mí, experiencia, skills, intereses y contacto) y fichas de detalle que se abren como ventana encima: `/projects/:slug`, `/experience`, `/experience/:role`, `/multimedia-engineering`, `/coding-design` y `/toolkit`. Modo claro/oscuro persistente y botón para pausar las animaciones.

El contenido está separado de la presentación, en módulos de datos tipados:

| Qué | Dónde |
| --- | --- |
| Enlaces, correo y CV | `src/config/site.ts` |
| Proyectos, intereses y soft skills | `src/features/projects/services/data.ts` |
| Puestos del acordeón y fichas de carrera | `src/features/experience/services/data.ts` |
| Fichas de Multimedia, Coding & Design y Toolkit | `src/features/details/services/pages.data.ts` |
| Hero, sobre mí y stack | `src/features/{hero,about-me,skills}/services/data.ts` |

**Stack:** React 18.3, TypeScript 5.5, Vite 5.4, Tailwind CSS 3.4 y React Router 7. Gestor: pnpm.

**Diseño:** los tokens (colores claro/oscuro y fuentes autoalojadas DM Sans, DM Mono y Caveat) están en `src/styles/tokens.css` y Tailwind los expone en `tailwind.config.js`. Ancho máximo 1190px y una columna por debajo de 740px. Cada sección importa su propio CSS junto a su componente.

```bash
cd portfolio-andrea
pnpm install
pnpm dev
```

Vite sirve en [http://localhost:5173](http://localhost:5173) por defecto.

Scripts: `pnpm dev`, `pnpm build` (`tsc -b && vite build`), `pnpm preview`, `pnpm lint`. Para un deploy, el comando de build es `pnpm build` y la carpeta de salida es `dist`.

```
portfolio-andrea/src/
├── assets/              # retratos, capturas (WebP) y fuentes con sus licencias
├── components/
│   ├── layout/          # header, footer, logo
│   └── ui/              # primitivas: botones, Section, Tags, Accordion, SkillBar, DetailDialog…
├── config/              # site.ts (enlaces, CV) y navigation.ts
├── context/             # MotionProvider (pausa + prefers-reduced-motion)
├── features/
│   ├── about-me/  contact/  details/  experience/
│   ├── hero/  interests/  projects/  skills/
├── hooks/               # useTheme, useReveal, useScrollSpy, useCloseDetail
├── layouts/
├── pages/               # main-page (portada + <Outlet/> de las fichas)
└── styles/              # tokens.css, base.css, motion.css
```

Las fichas son rutas de cliente: en el hosting, todas las rutas deben servir `index.html` (en Vercel, una rewrite de `/(.*)` a `/index.html`) para que funcionen al recargar.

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
