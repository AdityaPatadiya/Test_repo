import Settings from '@/bases/base/components/ui/settings';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/Settings",
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {},
};
