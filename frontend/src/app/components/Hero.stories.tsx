import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import Hero from "./Hero";

const meta = {
  title: "Sections/Hero",
  component: Hero,
  // The fake records from src/mocks/pocketbase.ts, passed in as props
  args: { items: mockCollections.hero },
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // Checks that the data is shown
    await expect(await canvas.findByText("Tattoo studio")).toBeVisible();
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

// Nothing entered in PocketBase yet
export const Empty: Story = {
  args: { items: [] },
};
