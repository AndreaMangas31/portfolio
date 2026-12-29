import { BookmarksProvider } from "../../features/bookmarks/components/Bookmarks";
import { ReactNode } from "react";
import { Header } from "../header";
import { ScrollToTop } from "../scrollToTop";

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <BookmarksProvider>
      <div className="min-h-screen bg-paper bg-[url(/images/grain.svg)] text-ink">
        <ScrollToTop />
        <Header />
        <main>{children}</main>
      </div>
    </BookmarksProvider>
  );
};
