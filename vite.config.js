import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "/math-planimetry-trainer/",

  devtools: {
    apply: "serve",
  },

  plugins: [react()],

  build: {
    rolldownOptions: {
      input: {
        main: resolve(projectRoot, "index.html"),
        about: resolve(projectRoot, "about.html"),
      },
    },
  },
});
