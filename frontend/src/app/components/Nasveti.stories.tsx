import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { emptyHandlers } from "@/mocks/pocketbase";
import Nasveti from "./Nasveti";

const meta = {
  title: "Sections/Nasveti",
  component: Nasveti,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Nasveti>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Naslov sekcije z nasveti" }),
    ).toBeVisible();
  },
};

export const Empty: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
};
