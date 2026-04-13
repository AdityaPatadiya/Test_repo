import EmojiPicker2 from '@/bases/base/components/ui/emoji-picker-2';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/base/EmojiPicker2',
  argTypes: {},
  render: (args) => <EmojiPicker2 {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    id: '2ac07f03005e',
    name: 'anno-emoji',
    label: 'Emoji picker',
  },
};

