import { ComponentType } from "react";
import { MainPage } from "../src/pages/main-page.page";
import { MultimediaEngineering } from "../src/pages/multimedia-engineering.page";
import { CodingDesign } from "../src/pages/coding-design.page";
import { Experience } from "../src/pages/experience.page";
import { ProjectDetail } from "../src/features/projects/components/projectDetail.component";

interface RouteConfig {
  path: string;
  element: ComponentType;
}

export const routeViews: Record<string, RouteConfig> = {
  main: {
    path: "/",
    element: MainPage,
  },
  multimediaEngineering: {
    path: "/multimedia-engineering",
    element: MultimediaEngineering,
  },
  experience: {
    path: "/experience",
    element: Experience,
  },
  codingDesign: {
    path: "/coding-design",
    element: CodingDesign,
  },
};

/** Details that open as a dialog over the home page (children of "/"). */
export const detailRoutes: Record<string, RouteConfig> = {
  project: {
    path: "projects/:slug",
    element: ProjectDetail,
  },
};
