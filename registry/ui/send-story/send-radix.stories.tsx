import Send from '@/bases/base/components/ui/send';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/Send',
  argTypes: {},
  render: (args) => <Send {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: '568b83c3872b',
    name: 'composer-send',
    label: 'Send',
  },
};

