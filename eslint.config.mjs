import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Fontes do design e scripts de verificacao pixel-a-pixel: nao sao app.
    ".design-src/**",
    // Kit de ilustração de terceiros (MIT), usado nas cenas do case Smallyard.
    "src/components/stageshow/kit/**",
  ]),
]);

export default eslintConfig;
