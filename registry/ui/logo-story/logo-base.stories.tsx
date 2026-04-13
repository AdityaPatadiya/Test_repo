import Logo from '@/bases/base/components/ui/logo';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/base/Logo",
  argTypes: {},
  render: () => <Logo />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {};
