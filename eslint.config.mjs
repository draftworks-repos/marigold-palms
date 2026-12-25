import { defineConfig } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  {
    ignores: ["dist/**", "node_modules/**"],
  },
  {
    extends: [...next],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
]);
