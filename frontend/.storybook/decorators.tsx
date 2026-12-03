import type { Decorator } from "@storybook/nextjs-vite";

/**
 * Wraps a page story like layout.tsx wraps a real page. The navigation is
 * fixed, so the real <body> has pt-[160px] to start the content below it.
 * Storybook doesn't use layout.tsx, so page stories need this instead.
 */
export const withPageLayout: Decorator = (Story) => (
  <div className="antialiased pt-[160px] scroll-smooth">
    <Story />
  </div>
);
