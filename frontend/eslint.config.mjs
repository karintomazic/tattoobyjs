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
      // Images do go through Next.js's optimizer, but via
      // getImageProps() on a plain <img> (see src/lib/images.ts), so each
      // image keeps its own CSS. This rule can't see that, so it's off.
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
