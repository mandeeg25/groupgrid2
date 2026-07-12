import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite build config for the GroupGrid app.
export default defineConfig({
  plugins: [react()],
});
