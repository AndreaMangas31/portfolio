import { NavLink } from "react-router-dom";
import { STRAW_HAT_CREW_ID } from "../api/interfaces";

const links = [
  { to: "/", label: "Home" },
  { to: `/crew/${STRAW_HAT_CREW_ID}`, label: "Crew" },
  { to: "/explore", label: "Explore" },
];

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-oceanBlue-900/90 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <NavLink to="/" className="text-white font-extrabold tracking-wide">
          ONE PIECE
        </NavLink>
        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
