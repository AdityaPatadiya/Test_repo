import More from '@/bases/base/components/ui/more';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/More",
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {},
};
