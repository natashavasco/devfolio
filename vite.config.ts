import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // The site is hosted at https://natashavasco.github.io/devfolio
  base: "/devfolio/",
  plugins: [react()],
  server: { port: 3000 },
  // `npm run deploy` publishes this folder
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
  },
});
