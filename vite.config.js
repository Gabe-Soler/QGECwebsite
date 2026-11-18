import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const page = (file) => resolve(import.meta.dirname, file);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Each page keeps its own URL, matching the original static site.
      input: {
        main: page("index.html"),
        registration: page("registration.html"),
        sponsorship: page("sponsorship-package.html")
      }
    }
  }
});
