import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" works both on https://<user>.github.io/open-west-lake/ and custom domains.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
