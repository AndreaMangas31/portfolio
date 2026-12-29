// Contact info and global links, all in one place.
export const site = {
  name: "Andrea Mangas",
  role: "CTO & Full Stack Engineer",
  email: "andrea.mangas3103@gmail.com",
  github: "https://github.com/AndreaMangas31",
  linkedin: "https://www.linkedin.com/in/andrea-mangas-torres",
  /** Public CV inside `public/`; `null` hides every CV button. Never a version with phone or address. */
  cv: {
    href: "/cv/AndreaMangas_CV.pdf" as string | null,
    fileName: "AndreaMangas_CV.pdf",
  },
} as const;

export const hasCv = (): boolean => Boolean(site.cv.href);
