import { useEffect, useRef, useState } from "react";
import "./header.css";
import { navItems } from "../../config/navigation";
import { useActiveSection, useScrollProgress } from "../../hooks/useScrollSpy";
import { cx } from "../../utils/generalFunctions.utils";
import { IconButton, LinkButton } from "../ui/button.component";
import { MotionToggle } from "../ui/motionToggle.component";
import { ThemeToggle } from "../ui/themeToggle.component";
import { Logo } from "./logo";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const progressRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useScrollProgress(progressRef);

  // El menú móvil se cierra con Escape o al tocar fuera.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!event.composedPath().includes(toggleRef.current as EventTarget)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header>
      <div className="wrap bar">
        <Logo label="Andrea Mangas, home" />
        <nav id="menu" aria-label="Primary" className={cx(open && "open")}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cx(item.mobileOnly && "mobileLink", active === item.href.slice(1) && "active")}
              aria-current={active === item.href.slice(1) ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="end">
          <MotionToggle />
          <ThemeToggle />
          <LinkButton href="#contact" size="small" icon="ne">
            Let’s talk
          </LinkButton>
          <IconButton
            ref={toggleRef}
            className="hamb"
            icon={open ? "x" : "menu"}
            label="Menu"
            aria-controls="menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          />
        </div>
      </div>
      <div className="progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
};
