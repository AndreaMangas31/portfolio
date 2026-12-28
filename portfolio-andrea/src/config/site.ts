/**
 * Datos de contacto y enlaces globales del portfolio.
 * Un único sitio para cambiarlos: cabecera, portada, contacto y pie los leen de aquí.
 */
export const site = {
  name: "Andrea Mangas",
  role: "Full Stack Engineer",
  email: "andrea.mangas3103@gmail.com",
  github: "https://github.com/AndreaMangas31",
  linkedin: "https://www.linkedin.com/in/andrea-mangas-torres",
  /**
   * Ruta pública del CV (fichero dentro de `public/`).
   * Pon `null` para ocultar todos los botones de descarga del CV.
   * Solo debe apuntar a una versión sin teléfono, dirección ni fecha de nacimiento.
   */
  cv: {
    href: "/cv/AndreaMangas_CV.pdf" as string | null,
    fileName: "AndreaMangas_CV.pdf",
  },
} as const;

export const hasCv = (): boolean => Boolean(site.cv.href);
