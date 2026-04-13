import MessageInput2 from '@/bases/base/components/ui/message-input-2';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/MessageInput2',
  argTypes: {},
  render: (args) => <MessageInput2 {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: '3bd44feedda0',
    name: 'anno-composer-input',
    label: 'Message input',
  },
};

