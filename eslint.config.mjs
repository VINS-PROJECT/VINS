import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,

  globalIgnores([
    "node_modules/**",
    ".next/**",
    "out/**",
    "build/**",
    ".netlify/**",
    "coverage/**",
    "next-env.d.ts",

    // Third-party PDF.js worker
    "public/pdf.worker.js",
  ]),
]);

export default eslintConfig;