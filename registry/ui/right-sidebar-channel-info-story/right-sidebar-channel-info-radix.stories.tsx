import RightSidebarChannelInfo from '@/bases/base/components/ui/right-sidebar-channel-info';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/RightSidebarChannelInfo',
  argTypes: {},
  render: (args) => <RightSidebarChannelInfo {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: '45fb11cf4599',
    name: 'right-sidebar',
    label: 'Right Sidebar / Channel Info',
  },
};

