import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import ErrorPage from "./error";

// What a visitor sees when a page can't load its content (error.tsx)
const meta = {
  title: "Pages/Error",
  component: ErrorPage,
  args: {
    error: new Error("PocketBase can't be reached"),
    // fn() records calls, so the test can check the button was clicked
    reset: fn(),
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// The message is announced to screen readers, and "Poskusi znova"
// (try again) asks Next.js to load the page again
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      /Vsebine trenutno ni bilo mogoče naložiti/,
    );
    await userEvent.click(canvas.getByRole("button", { name: "Poskusi znova" }));
    await expect(args.reset).toHaveBeenCalled();
  },
};
