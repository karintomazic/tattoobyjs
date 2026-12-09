import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { mockCollections } from "@/mocks/pocketbase";
import Merch from "./Merch";

const meta = {
  title: "Sections/Merch",
  component: Merch,
  // The fake records from src/mocks/pocketbase.ts, passed in as props
  args: {
    items: mockCollections.merch_content,
    images: mockCollections.merch_images,
  },
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Merch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Naslov sekcije merch" }),
    ).toBeVisible();
  },
};

// An image record without an uploaded file (like the broken ones in the
// live database) must be skipped, not shown as a broken image.
export const SkipsRecordsWithoutImage: Story = {
  args: {
    images: [
      mockCollections.merch_images[0],
      { ...mockCollections.merch_images[1], img: "" },
    ],
  },
  play: async ({ canvas }) => {
    const images = await canvas.findAllByRole("img", {
      name: /^Merch, slika/,
    });
    const sources = images.map((img) => img.getAttribute("src"));

    // The record with an image is shown…
    await expect(sources.some((src) => src?.includes("/merchimg1/"))).toBe(
      true,
    );
    // …and the record without one is skipped
    await expect(sources.some((src) => src?.includes("/merchimg2/"))).toBe(
      false,
    );
  },
};

// Interaction test: the pause button stops and restarts autoplay
export const PauseAndPlay: Story = {
  play: async ({ canvas, userEvent }) => {
    const pause = await canvas.findByRole("button", {
      name: "Ustavi predvajanje",
    });
    await userEvent.click(pause);
    // The same button now offers to start it again
    await expect(pause).toHaveAccessibleName("Predvajaj");

    await userEvent.click(pause);
    await expect(pause).toHaveAccessibleName("Ustavi predvajanje");
  },
};

// Nothing entered in PocketBase yet
export const Empty: Story = {
  args: { items: [], images: [] },
};
