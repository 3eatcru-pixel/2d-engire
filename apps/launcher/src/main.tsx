import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { EditorWorkbenchApp } from "./pages/editor-workbench/EditorWorkbenchApp";
import "./styles/global.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <EditorWorkbenchApp />
  </StrictMode>
);
