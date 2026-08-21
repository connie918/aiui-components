import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    outDir: "dist/package",
    emptyOutDir: true,
    lib: {
      entry: resolve(import.meta.dirname, "src/index.js"),
      name: "AIUIComponents",
      formats: ["es", "cjs"],
      fileName: (format) => format === "es" ? "index.js" : "index.cjs",
      cssFileName: "styles",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "lucide-react",
        "motion/react",
      ],
    },
  },
  plugins: [react()],
});
