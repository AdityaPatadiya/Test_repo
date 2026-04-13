import PinnedItems from '@/bases/base/components/ui/pinned-items';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/PinnedItems',
  argTypes: {},
  render: (args) => <PinnedItems {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: '3029422183c4',
    name: 'pinned-items',
    label: 'Pinned items',
  },
};

