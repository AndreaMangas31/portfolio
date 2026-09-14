import { personalProjects } from "../services/data";
import { ProjectCardsGrid } from "./projectCardsGrid.component";

export const PersonalProjectsTabs = () => (
  <ProjectCardsGrid items={personalProjects} />
);
