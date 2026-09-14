import { ReactNode } from "react";
import { Header } from "../header";
import { ScrollToTop } from "../scrollToTop";

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="main-layout bg-oceanBlue-400 min-h-screen">
      <ScrollToTop />
      <Header />
      {children}
    </div>
  );
};
