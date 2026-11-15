import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { withPageLayout } from "../../.storybook/decorators";
import { errorHandlers } from "@/mocks/pocketbase";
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

// PocketBase answers every request with a 500 error: the page shows one
// error message (not one per section)
export const ServerError: Story = {
  parameters: {
    msw: { handlers: { pocketbase: errorHandlers } },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(/Vsebine trenutno ni bilo mogoče naložiti/),
    ).toBeInTheDocument();
    await expect(canvas.getAllByRole("alert")).toHaveLength(1);
  },
};
