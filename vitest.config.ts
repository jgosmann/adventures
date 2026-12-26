import { defineConfig } from "vitest/config"
import dsv from "@rollup/plugin-dsv"
import { fileURLToPath } from "node:url"

export default defineConfig({
  plugins: [dsv()],
  esbuild: { jsx: "automatic" },
  resolve: {
    alias: {
      "/pagefind/pagefind.js": fileURLToPath(
        new URL("./test/pagefind.ts", import.meta.url)
      ),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/**/*.spec.{ts,tsx}"],
    setupFiles: ["./test/setup.ts"],
  },
})
