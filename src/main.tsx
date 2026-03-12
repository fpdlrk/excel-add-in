import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./shared/styles/global.css";
import App from "./App.tsx";
import { DndProvider, getBackendOptions, MultiBackend } from "@minoru/react-dnd-treeview";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DndProvider backend={MultiBackend} options={getBackendOptions()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </DndProvider>
  </StrictMode>,
);
