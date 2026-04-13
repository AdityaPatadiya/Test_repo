import HamburgerMobile from '@/bases/base/components/ui/hamburger-mobile';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/base/HamburgerMobile",
  argTypes: {},
  render: () => <HamburgerMobile />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {};
