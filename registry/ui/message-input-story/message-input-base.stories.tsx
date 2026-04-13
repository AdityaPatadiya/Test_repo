import MessageInput from '@/bases/base/components/ui/message-input';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/base/MessageInput',
  argTypes: {},
  render: (args) => <MessageInput {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    id: 'a529dea9ef4b',
    name: 'composer-input',
    label: 'Message input',
  },
};

