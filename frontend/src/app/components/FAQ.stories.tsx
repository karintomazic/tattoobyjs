import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { emptyHandlers } from "@/mocks/pocketbase";
import FAQ from "./FAQ";

const meta = {
  title: "Sections/FAQ",
  component: FAQ,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FAQ>;

export default meta;
type Story = StoryObj<typeof meta>;

// Uses the default fake data from src/mocks/pocketbase.ts
export const Default: Story = {};

// Interaction test: a question opens on click and closes on a second click
export const OpenAndClose: Story = {
  play: async ({ canvas, userEvent }) => {
    // findBy… waits until the data has loaded
    const question = await canvas.findByRole("button", {
      name: "Primer vprašanja številka 1?",
    });
    await expect(question).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(question);
    await expect(question).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(question);
    await expect(question).toHaveAttribute("aria-expanded", "false");
  },
};

// Only one question can be open at a time
export const OpeningAnotherClosesFirst: Story = {
  play: async ({ canvas, userEvent }) => {
    const first = await canvas.findByRole("button", {
      name: "Primer vprašanja številka 1?",
    });
    const second = canvas.getByRole("button", {
      name: "Primer vprašanja številka 2?",
    });

    await userEvent.click(first);
    await userEvent.click(second);

    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(second).toHaveAttribute("aria-expanded", "true");
  },
};

// No questions entered in PocketBase: only the heading shows
export const Empty: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
};
