import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { emptyHandlers } from "@/mocks/pocketbase";
import Hero from "./Hero";

const meta = {
  title: "Sections/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // Checks that the fake data arrived and rendered
    await expect(await canvas.findByText("Tattoo studio")).toBeVisible();
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

export const Empty: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
};
