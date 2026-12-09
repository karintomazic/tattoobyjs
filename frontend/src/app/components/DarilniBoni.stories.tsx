import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import DarilniBoni from "./DarilniBoni";

const meta = {
  title: "Sections/DarilniBoni",
  component: DarilniBoni,
  // The fake records from src/mocks/pocketbase.ts, passed in as props
  args: { items: mockCollections.darilni_boni },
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

// Nothing entered in PocketBase yet
export const Empty: Story = {
  args: { items: [] },
};
