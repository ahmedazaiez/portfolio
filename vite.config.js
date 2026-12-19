import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps asset paths relative, so the build works on GitHub Pages
// whether the site lives at <user>.github.io or <user>.github.io/<repo>.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
