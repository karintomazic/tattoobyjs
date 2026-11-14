import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Kontakt, { ContactCard } from "./Kontakt";

// The whole section, exactly as it appears on the homepage
const meta = {
  title: "Sections/Kontakt",
  component: Kontakt,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Kontakt>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Single cards. These use `render` because ContactCard is a different
// component than the one in `meta`.
export const CardWithLink: Story = {
  render: () => (
    <div className="max-w-sm p-8">
      <ContactCard
        title="Email"
        icon={<FontAwesomeIcon icon={faEnvelope} />}
        href="mailto:tattoostudiobyjs@gmail.com"
      >
        <p>tattoostudiobyjs@gmail.com</p>
      </ContactCard>
    </div>
  ),
};

export const CardWithoutLink: Story = {
  render: () => (
    <div className="max-w-sm p-8">
      <ContactCard title="Odpiralni čas" icon={<FontAwesomeIcon icon={faClock} />}>
        <p>Po dogovoru</p>
      </ContactCard>
    </div>
  ),
};

export const CardWithoutIcon: Story = {
  render: () => (
    <div className="max-w-sm p-8">
      <ContactCard title="Odpiralni čas">
        <p>Po dogovoru</p>
      </ContactCard>
    </div>
  ),
};
