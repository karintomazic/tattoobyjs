import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { http, HttpResponse } from "msw";
import { expect } from "storybook/test";
import {
  emptyHandlers,
  mockCollections,
  pocketbaseHandlers,
} from "@/mocks/pocketbase";
import Merch from "./Merch";

const meta = {
  title: "Sections/Merch",
  component: Merch,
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
  parameters: {
    msw: {
      handlers: {
        pocketbase: [
          http.get("*/api/collections/merch_images/records", () =>
            HttpResponse.json({
              page: 1,
              perPage: 50,
              totalItems: 2,
              totalPages: 1,
              items: [
                mockCollections.merch_images[0],
                { ...mockCollections.merch_images[1], img: "" },
              ],
            }),
          ),
          // Everything else uses the normal fake data
          ...pocketbaseHandlers,
        ],
      },
    },
  },
  play: async ({ canvas }) => {
    // Wait for the images themselves: they come from a different
    // collection than the heading and can arrive later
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

export const Empty: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
};
