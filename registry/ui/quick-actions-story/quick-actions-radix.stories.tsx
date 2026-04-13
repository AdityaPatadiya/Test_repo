import QuickActions from '@/bases/base/components/ui/quick-actions';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/QuickActions",
  argTypes: {},
  render: () => <QuickActions />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
