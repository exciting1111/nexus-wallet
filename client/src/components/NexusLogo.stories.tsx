import type { Meta, StoryObj } from "@storybook/react";
import NexusLogo from "./NexusLogo";

const meta = {
  title: "Brand/NexusLogo",
  component: NexusLogo,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    animated: { control: "boolean" },
    className: { control: "text" },
  },
} satisfies Meta<typeof NexusLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "w-32 h-32",
    animated: false,
  },
};

export const Animated: Story = {
  args: {
    className: "w-32 h-32",
    animated: true,
  },
};

export const Small: Story = {
  args: {
    className: "w-12 h-12",
    animated: false,
  },
};
