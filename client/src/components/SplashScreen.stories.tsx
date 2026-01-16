import type { Meta, StoryObj } from "@storybook/react";
import SplashScreen from "./SplashScreen";

const meta = {
  title: "App/SplashScreen",
  component: SplashScreen,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    onComplete: { action: "completed" },
  },
} satisfies Meta<typeof SplashScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
