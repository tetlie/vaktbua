import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  { files: ["**/*.{ts,tsx}"], extends: nextTypescript },
  globalIgnores([".next/**", "next-env.d.ts", "sanity.types.ts"]),
  {
    files: ["app/**/*.{ts,tsx}", "lib/**/*.ts", "sanity/**/*.ts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
]);
