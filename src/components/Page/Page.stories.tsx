import { Meta, StoryObj } from "@storybook/react";
import { Page, PageProps } from "./Page";
import { Button } from "../Button/Button";

const meta: Meta<PageProps> = {
  title: "Components/Page",
  component: Page,
};
export default meta;

type Story = StoryObj<PageProps>;

export const Default: Story = {
  args: {
    title: "Fayed Components Page",
    menuItems: ["Home", "Services", "Contact"],
    content: (
      <div>
        <p>Welcome to the demo page!</p>
        <Button label="Click Me" />
      </div>
    ),
  },
};
