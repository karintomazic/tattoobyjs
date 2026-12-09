import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { withPageLayout } from "../../../.storybook/decorators";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import PortfolioView from "./PortfolioView";

const meta = {
  title: "Pages/Portfolio",
  component: PortfolioView,
  args: {
    images: mockCollections.portfolio,
    itemsText: mockCollections.portfolio_text,
  },
  decorators: [withPageLayout],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof PortfolioView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const images = await canvas.findAllByRole("img", { name: /^Tattoo \d+$/ });
    await expect(images).toHaveLength(6);
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
