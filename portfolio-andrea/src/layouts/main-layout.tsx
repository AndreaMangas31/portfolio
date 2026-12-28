import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "../components/layout/header";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  // landing on /#work: React renders after the native jump, so scroll again (only on load;
  // in-page anchors are native and closing a detail must not move the scroll)
  useEffect(() => {
    if (!location.hash) {
      return;
    }
    const id = location.hash.replace("#", "");
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#5995ff] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-contrast"
      >
        Skip to content
      </a>
      <Header />
      {children}
    </>
  );
};
