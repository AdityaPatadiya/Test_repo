import ChannelSidebar from '@/bases/base/components/ui/channel-sidebar';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/base/ChannelSidebar",
  argTypes: {},
  render: () => <ChannelSidebar />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {};
