import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/bangers/latin-400.css";
import "@fontsource-variable/dm-sans";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing app root.");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
