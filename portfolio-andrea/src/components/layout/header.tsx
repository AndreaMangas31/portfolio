import { useEffect, useRef, useState } from "react";
import { navItems } from "../../config/navigation";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { cx } from "../../utils/generalFunctions.utils";
import { IconButton, LinkButton } from "../ui/button.component";
import { MotionToggle } from "../ui/motionToggle.component";
import { ThemeToggle } from "../ui/themeToggle.component";
import { interactive, transitionBase, pageContainer } from "../ui/styles";
import { Logo } from "./logo";

const navClasses = cx(
  "absolute left-1/2 flex -translate-x-1/2 items-center gap-[clamp(12px,1.8vw,28px)] text-[15px]",
  "narrow:gap-[23px] compact:gap-5 compact:text-[14px]",
  "tablet:static tablet:transform-none tablet:gap-4 tablet:text-[14px] tight:gap-[11px] tight:text-[13px]",
  // mobile: dropdown under the bar
  "single:absolute single:top-[66px] single:hidden single:w-full single:border-b single:border-b-line single:bg-paper single:px-[5.5%] single:pb-[22px] single:pt-3 single:shadow-[0_13px_15px_theme(colors.menu-shadow)]",
);
const linkClasses = cx(interactive, transitionBase, "relative font-bold tracking-[-0.025em] hover:text-brand single:py-3 single:text-[18px]");
// little dot under the current section
const activeClasses =
  "text-brand after:absolute after:-bottom-[7px] after:left-[48%] after:h-[5px] after:w-[5px] after:rounded-full after:bg-brand after:content-[''] single:after:hidden";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const progressRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useScrollProgress(progressRef);

  // close the mobile menu on Escape or a click outside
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
    <header className="sticky top-0 z-[9] bg-[color:color-mix(in_srgb,var(--paper)_91%,transparent)] backdrop-blur-[19px]">
      <div className={cx(pageContainer, "flex h-[86px] items-center justify-between compact:h-[74px] single:h-[67px]")}>
        <Logo label="Andrea Mangas, home" />
        <nav id="menu" aria-label="Primary" className={cx(navClasses, open && "single:grid single:gap-0")}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cx(
                linkClasses,
                item.mobileOnly && "hidden tablet:block single:flex",
                item.highlight && "text-brand",
                active === item.href.slice(1) && activeClasses,
              )}
              aria-current={active === item.href.slice(1) ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-[23px] compact:gap-4 tablet:gap-[13px] single:gap-3">
          <MotionToggle />
          <ThemeToggle />
          <LinkButton
            href="#contact"
            size="small"
            icon="ne"
            className="tablet:hidden single:h-9 single:gap-2.5 single:text-[13px] xs:hidden"
          >
            Let’s talk
          </LinkButton>
          <IconButton
            ref={toggleRef}
            className="hidden single:flex single:w-6"
            icon={open ? "x" : "menu"}
            label="Menu"
            aria-controls="menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          />
        </div>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-pop scale-x-0"
        ref={progressRef}
        aria-hidden="true"
      />
    </header>
  );
};
