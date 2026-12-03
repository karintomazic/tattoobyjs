import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import MainHeading from "./MainHeading";

const meta = {
  title: "Blocks/MainHeading",
  component: MainHeading,
  tags: ["autodocs"],
  args: {
    children: "Pogosta vprašanja",
  },
} satisfies Meta<typeof MainHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongText: Story = {
  args: {
    children:
      "Vse, kar morate vedeti pred svojo prvo tetovažo in po njej",
  },
};

export const WithExtraClass: Story = {
  args: {
    className: "text-center",
  },
};
