import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";
type Theme = "light" | "dark";

const systemPrefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;
const storedTheme = (): Theme | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
};

const applyTheme = (theme: Theme) => document.documentElement.classList.toggle("dark", theme === "dark");

/**
 * Tema claro/oscuro. Respeta prefers-color-scheme hasta que la usuaria elige,
 * y entonces guarda su elección. index.html aplica la clase antes de pintar para evitar parpadeos.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => storedTheme() ?? (systemPrefersDark() ? "dark" : "light"));

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (!storedTheme()) setTheme(media.matches ? "dark" : "light");
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* almacenamiento no disponible: el tema solo dura esta visita */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
