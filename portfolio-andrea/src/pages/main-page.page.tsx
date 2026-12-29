import { Outlet } from "react-router-dom";
import { AboutSection } from "../features/about-me/view/aboutSection.view";
import { AgentsSection } from "../features/agents/view/agentsSection.view";
import { ContactSection } from "../features/contact/view/contactSection.view";
import { ExperienceSection } from "../features/experience/view/experienceSection.view";
import { HeroSection } from "../features/hero/view/heroSection.view";
import { LeadershipSection } from "../features/leadership/view/leadershipSection.view";
import { ImpactSection } from "../features/impact/view/impactSection.view";
import { InterestsSection } from "../features/interests/view/interestsSection.view";
import { ProjectsSection } from "../features/projects/view/projectsSection.view";
import { SkillsSection } from "../features/skills/view/skillsSection.view";

export const MainPage = () => {
  return (
    <main id="main">
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <LeadershipSection />
      <ImpactSection />
      <AgentsSection />
      <SkillsSection />
      <InterestsSection />
      <ContactSection />
      {/* details open as a dialog on top */}
      <Outlet />
    </main>
  );
};
