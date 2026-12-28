import { ComponentType } from "react";
import { MainPage } from "../src/pages/main-page.page";
import { ProjectDetail } from "../src/features/projects/components/projectDetail.component";
import { PageDetail } from "../src/features/details/components/pageDetail.component";

interface RouteConfig {
  path: string;
  element: ComponentType;
}

export const routeViews: Record<string, RouteConfig> = {
  main: {
    path: "/",
    element: MainPage,
  },
};

/** Details that open as a dialog over home (children of "/"). Old routes stay so old links still work. */
export const detailRoutes: Record<string, RouteConfig> = {
  project: { path: "projects/:slug", element: ProjectDetail },
  experience: { path: "experience", element: PageDetail },
  experienceRole: { path: "experience/:role", element: PageDetail },
  multimediaEngineering: { path: "multimedia-engineering", element: PageDetail },
  codingDesign: { path: "coding-design", element: PageDetail },
  toolkit: { path: "toolkit", element: PageDetail },
};
