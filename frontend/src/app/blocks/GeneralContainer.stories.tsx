import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import GeneralContainer from "./GeneralContainer";
import MainHeading from "./MainHeading";

const meta = {
  title: "Blocks/GeneralContainer",
  component: GeneralContainer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    children: (
      <>
        <MainHeading>Naslov sekcije</MainHeading>
        <p>Vsebina sekcije…</p>
      </>
    ),
  },
} satisfies Meta<typeof GeneralContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
