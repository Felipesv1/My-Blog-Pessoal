import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  ssr: {
    noExternal: ["react-router-dom", "react-router", "@remix-run/router"],
  },
  build: {
    outDir: isSsrBuild ? "dist-ssr" : "build",
    sourcemap: false,
    cssCodeSplit: false,
    minify: "esbuild",
    target: "es2020",
    assetsInlineLimit: 0,
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks(id) {
              if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) {
                return "react-vendor";
              }
              if (id.includes("node_modules/react-router") || id.includes("node_modules/@remix-run")) {
                return "router";
              }
            },
          },
        },
  },
}));
