import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import AboutMe from "./AboutMe";

const meta = {
  title: "Sections/AboutMe",
  component: AboutMe,
  // The fake records from src/mocks/pocketbase.ts, passed in as props
  args: { items: mockCollections.about },
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof AboutMe>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Naslov sekcije o meni" }),
    ).toBeVisible();
  },
};

// Nothing entered in PocketBase yet
export const Empty: Story = {
  args: { items: [] },
};
