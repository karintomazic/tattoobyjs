import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import DodatniNapotki from "./DodatniNapotki";

const meta = {
  title: "Sections/DodatniNapotki",
  component: DodatniNapotki,
  // The fake records from src/mocks/pocketbase.ts, passed in as props
  args: { items: mockCollections.dodatni_napotki },
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof DodatniNapotki>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Naslov sekcije z napotki" }),
    ).toBeVisible();
  },
};

// Nothing entered in PocketBase yet
export const Empty: Story = {
  args: { items: [] },
};
