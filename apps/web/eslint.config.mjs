import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

import noHardcodedDesignValues from "./eslint-rules/no-hardcoded-design-values.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    files: ["src/**/*.{ts,tsx}"],

    plugins: {
      aayu: {
        rules: {
          "no-hardcoded-design-values": noHardcodedDesignValues,
        },
      },
    },

    rules: {
      "aayu/no-hardcoded-design-values": "error",
    },
  },

  // The design-system showcase intentionally displays
  // actual hex values and font specifications.
  {
    files: ["src/app/(platform)/design-system/page.tsx"],
    rules: {
      "aayu/no-hardcoded-design-values": "off",
    },
  },

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
