import { useEffect, useState } from "react";

/** Id of the last section whose top passed 44% of the viewport. */
export function useActiveSection(): string | undefined {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
      const current = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.44).pop();
      setActive(current?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return active;
}
