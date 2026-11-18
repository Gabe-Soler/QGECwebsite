import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";

/** Renders a page component into #root. Each HTML page has its own entry file. */
export default function mount(Page) {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Page />
    </StrictMode>
  );
}
