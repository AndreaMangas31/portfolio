export interface NavItem {
  href: `#${string}`;
  label: string;
  /** Only in the mobile menu and on tablet. */
  mobileOnly?: boolean;
  /** Green link, like «How I lead» in the design. */
  highlight?: boolean;
}

/** Header links, same order as the home page. */
export const navItems: NavItem[] = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Experience" },
  { href: "#leadership", label: "How I lead", highlight: true },
  { href: "#impact", label: "Impact" },
  { href: "#agents", label: "AI agents" },
  { href: "#skills", label: "Skills" },
  { href: "#interests", label: "Interests" },
  { href: "#contact", label: "Contact", mobileOnly: true },
];
