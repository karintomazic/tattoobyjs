import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import Navigation from "./Navigation";

const meta = {
  title: "Layout/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};

// Interaction test: opens the mobile menu, checks it shows, closes it again
export const MobileMenuOpenAndClose: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Open main menu" }),
    );
    await expect(canvas.getByRole("dialog")).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Close menu" }));
    await expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
  },
};
