import ChannelAction from '@/bases/base/components/ui/channel-action';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/ChannelAction",
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {},
};
