import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "MyGsapLib",
      formats: ["es", "umd"],
      fileName: (format) => `my-gsap-lib.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-dom", "gsap"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          gsap: "gsap",
        },
      },
    },
  },
});
