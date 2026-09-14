import { QueryClient, QueryClientProvider } from "react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "./ui/layouts/main-layout";
import { MainPage } from "./pages/home";
import { CharacterDetailPage } from "./pages/character-detail.page";
import { ExplorePage } from "./pages/explore.page";
import { CrewDetailPage } from "./pages/crew-detail.page";
import "./styles/root-styles.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <MainLayout>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/character/:id" element={<CharacterDetailPage />} />
            <Route path="/crew/:id" element={<CrewDetailPage />} />
          </Routes>
        </MainLayout>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
