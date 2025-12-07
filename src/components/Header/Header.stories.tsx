import { Meta, StoryObj } from "@storybook/react";
import { Header, HeaderProps } from "./Header";

const meta: Meta<HeaderProps> = {
  title: "Components/Header",
  component: Header,
};
export default meta;

type Story = StoryObj<HeaderProps>;

export const Default: Story = {
  args: {
    title: "Fayed Components",
    menuItems: ["Home", "About", "Contact"],
  },
};
