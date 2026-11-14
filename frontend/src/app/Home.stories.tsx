import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { withPageLayout } from "../../.storybook/decorators";
import Home from "./page";

// The whole homepage, with fake data in every section
const meta = {
  title: "Pages/Home",
  component: Home,
  decorators: [withPageLayout],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Home>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
