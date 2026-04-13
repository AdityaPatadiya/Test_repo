import MessageStream from '@/bases/base/components/ui/message-stream';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta = {
  title: 'design/radix/MessageStream',
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {},
};
