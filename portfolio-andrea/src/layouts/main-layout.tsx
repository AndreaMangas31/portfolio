import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Footer } from "../components/layout/footer";
import { Header } from "../components/layout/header";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  // Al llegar con un #ancla (p. ej. /#work) React pinta después del scroll nativo: lo repetimos.
  useEffect(() => {
    if (!location.hash) {
      return;
    }
    const id = location.hash.replace("#", "");
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-contrast"
      >
        Skip to content
      </a>
      <Header />
      {children}
      <Footer />
    </>
  );
};
