import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import coreWebVitals from "eslint-config-next/core-web-vitals";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const eslintConfig = [
  ...coreWebVitals,
  {
    ignores: [".next/**", "out/**", "build/**", "data/**", "public/js/**"],
  },
];

export default eslintConfig;
