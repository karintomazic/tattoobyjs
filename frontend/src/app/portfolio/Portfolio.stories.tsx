import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { withPageLayout } from "../../../.storybook/decorators";
import { expect } from "storybook/test";
import Portfolio from "./page";

const meta = {
  title: "Pages/Portfolio",
  component: Portfolio,
  decorators: [withPageLayout],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Portfolio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // The masonry grid loads after the page, so wait for the images
    const images = await canvas.findAllByRole("img", { name: /^Tattoo \d+$/ });
    await expect(images).toHaveLength(6);
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
