import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { withPageLayout } from "../../../.storybook/decorators";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import KremeView from "./KremeView";

const meta = {
  title: "Pages/KremeZaNego",
  component: KremeView,
  args: { items: mockCollections.kreme_za_nego },
  decorators: [withPageLayout],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof KremeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("Ime kreme številka 1"),
    ).toBeVisible();
  },
};
