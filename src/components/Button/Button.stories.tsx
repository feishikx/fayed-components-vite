import { Meta, StoryObj } from "@storybook/react";
import { Button, ButtonProps } from "./Button";

const meta: Meta<ButtonProps> = {
  title: "Components/Button",
  component: Button,
};
export default meta;

type Story = StoryObj<ButtonProps>;

export const Primary: Story = {
  args: { label: "点击我" },
};
