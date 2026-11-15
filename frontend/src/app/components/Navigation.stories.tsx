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
    const openButton = canvas.getByRole("button", { name: "Odpri meni" });
    await expect(openButton).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(openButton);
    await expect(openButton).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(canvas.getByRole("button", { name: "Zapri meni" }));
    await expect(openButton).toHaveAttribute("aria-expanded", "false");
    await expect(
      canvas.queryByRole("button", { name: "Zapri meni" }),
    ).not.toBeInTheDocument();
  },
};

// Keyboard: Escape closes the menu and focus goes back to the menu button
export const MobileMenuKeyboard: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
  play: async ({ canvas, userEvent }) => {
    const openButton = canvas.getByRole("button", { name: "Odpri meni" });
    await userEvent.click(openButton);

    await userEvent.keyboard("{Escape}");
    await expect(openButton).toHaveAttribute("aria-expanded", "false");
    // Focus is back on the button that opened the menu
    await expect(openButton).toHaveFocus();
  },
};

// The skip link is the first thing Tab reaches
export const SkipLink: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: "Preskoči na vsebino" }),
    ).toHaveFocus();
  },
};
