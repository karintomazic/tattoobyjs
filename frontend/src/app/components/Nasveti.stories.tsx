import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { http, HttpResponse } from "msw";
import {
  emptyHandlers,
  mockCollections,
  pocketbaseHandlers,
} from "@/mocks/pocketbase";
import Nasveti from "./Nasveti";

const meta = {
  title: "Sections/Nasveti",
  component: Nasveti,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Nasveti>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Naslov sekcije z nasveti" }),
    ).toBeVisible();
  },
};

export const Empty: Story = {
  parameters: {
    msw: { handlers: { pocketbase: emptyHandlers } },
  },
};

// Rich text as an attacker would write it if they got into the PocketBase
// admin. Every one of these tries to run code in the visitor's browser.
const maliciousContent = `
  <p>Varno besedilo ostane.</p>
  <script>window.hacked = true;</script>
  <img src="x" alt="" onerror="window.hacked = true">
  <a href="javascript:window.hacked = true">Klikni me</a>
  <ul><li>Točka seznama</li></ul>
`;

/** Checks that dangerous HTML from PocketBase is removed before it's shown. */
export const MaliciousContent: Story = {
  parameters: {
    msw: {
      handlers: {
        pocketbase: [
          http.get("*/api/collections/nasveti/records", () =>
            HttpResponse.json({
              page: 1,
              perPage: 500,
              totalItems: 1,
              totalPages: 1,
              items: [
                { ...mockCollections.nasveti[0], content: maliciousContent },
              ],
            }),
          ),
          ...pocketbaseHandlers,
        ],
      },
    },
  },
  play: async ({ canvas, canvasElement }) => {
    // The safe text and the list (with its check icon) still show
    await expect(
      await canvas.findByText("Varno besedilo ostane."),
    ).toBeVisible();
    const listItem = canvas.getByText("Točka seznama").closest("li");
    await expect(listItem?.querySelector("svg")).not.toBeNull();

    // Everything that could run code is gone
    await expect(canvasElement.querySelector("script")).toBeNull();
    await expect(canvasElement.querySelector("[onerror]")).toBeNull();
    const link = canvas.getByText("Klikni me");
    await expect(link.getAttribute("href") ?? "").not.toContain("javascript:");
    await expect("hacked" in window).toBe(false);
  },
};
