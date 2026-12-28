export interface NavItem {
  href: `#${string}`;
  label: string;
  /** Solo se muestra en el menú móvil y en tablet. */
  mobileOnly?: boolean;
}

/** Enlaces de la cabecera, en el orden de la portada. */
export const navItems: NavItem[] = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#interests", label: "Interests" },
  { href: "#contact", label: "Contact", mobileOnly: true },
];
