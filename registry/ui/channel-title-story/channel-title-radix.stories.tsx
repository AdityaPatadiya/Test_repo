import ChannelTitle from '@/bases/base/components/ui/channel-title';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/ChannelTitle",
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {},
};
