import Profile from '@/bases/base/components/ui/profile';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/Profile",
  argTypes: {},
  render: () => <Profile />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
