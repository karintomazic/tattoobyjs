import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { emptyHandlers } from "@/mocks/pocketbase";
import DarilniBoni from "./DarilniBoni";

const meta = {
  title: "Sections/DarilniBoni",
  component: DarilniBoni,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof DarilniBoni>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Darilni boni" }),
    ).toBeVisible();
  },
};

export const Empty: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
};
