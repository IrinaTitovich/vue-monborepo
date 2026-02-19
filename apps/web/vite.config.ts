import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith("lit-"),
        },
      },
    }),
  ],
  resolve: {
    alias: {
      "@repo/ui-vue": path.resolve(__dirname, "../../packages/ui-vue/src"),
      "@repo/utils": path.resolve(__dirname, "../../packages/utils/src"),
      "@repo/ui-lit": path.resolve(__dirname, "../../packages/ui-lit/src"),
    },
  },
});
