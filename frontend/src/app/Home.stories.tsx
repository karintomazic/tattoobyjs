import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { withPageLayout } from "../../.storybook/decorators";
import { mockCollections } from "@/mocks/pocketbase";
import HomeView from "./HomeView";

// The whole homepage, with fake data in every section
const meta = {
  title: "Pages/Home",
  component: HomeView,
  args: {
    hero: mockCollections.hero,
    about: mockCollections.about,
    nasveti: mockCollections.nasveti,
    napotki: mockCollections.dodatni_napotki,
    boni: mockCollections.darilni_boni,
    faqs: mockCollections.FAQ,
    merch: mockCollections.merch_content,
    merchImages: mockCollections.merch_images,
  },
  decorators: [withPageLayout],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof HomeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
