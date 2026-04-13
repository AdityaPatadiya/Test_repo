import EmojiPicker from '@/bases/base/components/ui/emoji-picker';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/EmojiPicker',
  argTypes: {},
  render: (args) => <EmojiPicker {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: 'a2f9add05d2a',
    name: 'composer-emoji',
    label: 'Emoji picker',
  },
};

