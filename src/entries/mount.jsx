import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "../index.css";

/**
 * Renders a page component into #root. Each HTML page has its own entry file.
 * In production builds #root already holds pre-rendered HTML (see
 * scripts/prerender.mjs), so React hydrates it; in dev it renders from scratch.
 */
export default function mount(Page) {
  const root = document.getElementById("root");
  const app = (
    <StrictMode>
      <Page />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
