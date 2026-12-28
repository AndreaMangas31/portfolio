import { Outlet } from "react-router-dom";
import { AboutMeSection } from "../features/about-me/view/aboutMeSection.view";
import { AboutSection } from "../features/about-me/view/aboutSection.view";
import { HeroSection } from "../features/hero/view/heroSection.view";
import { ProjectsSection as LegacyExperienceSection } from "../features/projects/view/experienceSection.view";
import { ProjectsSection } from "../features/projects/view/projectsSection.view";

export const MainPage = () => {
  return (
    <main id="main">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      {/* Contenido anterior: se rediseña en la siguiente PR (experiencia, skills, intereses). */}
      <AboutMeSection />
      <LegacyExperienceSection />
      {/* Fichas de detalle (/projects/:slug…) como ventana sobre la portada. */}
      <Outlet />
    </main>
  );
};
