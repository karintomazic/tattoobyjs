import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { withPageLayout } from "../../../.storybook/decorators";
import { expect } from "storybook/test";
import Nega from "./page";

const meta = {
  title: "Pages/Nega",
  component: Nega,
  decorators: [withPageLayout],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Nega>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Naslov strani o negi" }),
    ).toBeVisible();
  },
};
