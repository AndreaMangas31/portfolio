import { professionalExperience } from "../services/data";
import { ProjectCardsGrid } from "./projectCardsGrid.component";

export const ExperienceTabs = () => (
  <ProjectCardsGrid items={professionalExperience} />
);
