import React from "react";
import { Route, Routes } from "react-router-dom";
import { MainLayout } from "./layouts/main-layout";
import { detailRoutes, routeViews } from "../routes/routes";

function App() {
  return (
    <MainLayout>
      <Routes>
        {Object.values(routeViews).map(({ path, element }) => (
          <Route key={path} path={path} element={React.createElement(element)}>
            {path === routeViews.main.path &&
              Object.values(detailRoutes).map((detail) => (
                <Route key={detail.path} path={detail.path} element={React.createElement(detail.element)} />
              ))}
          </Route>
        ))}
        <Route path="*" element={React.createElement(routeViews.main.element)} />
      </Routes>
    </MainLayout>
  );
}

export default App;
