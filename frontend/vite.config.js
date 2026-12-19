import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Explicitly enable Vite's React plugin and automatic JSX runtime in both
// development and production builds.
export default defineConfig({
  plugins: [react()],
});
