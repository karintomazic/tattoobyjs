import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

// FlatCompat lets ESLint 9 use Next.js's rule sets, which are still in
// the older config format in Next 15
const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  {
    // Built or generated files, not our code
    ignores: [
      ".next/**",
      "node_modules/**",
      "storybook-static/**",
      "coverage/**",
      "public/mockServiceWorker.js",
      "next-env.d.ts",
    ],
  },
  // Next.js's recommended rules, including React hooks and accessibility
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // next/image would resize images on our server, but PocketBase
      // already serves resized copies (the ?thumb= in fileUrl), so plain
      // <img> with loading="lazy" is enough here
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
