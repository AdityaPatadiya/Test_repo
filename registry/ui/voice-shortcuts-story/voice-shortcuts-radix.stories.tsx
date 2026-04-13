import VoiceShortcuts from '@/bases/base/components/ui/voice-shortcuts';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/VoiceShortcuts',
  argTypes: {},
  render: (args) => <VoiceShortcuts {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: '2c5bca143780',
    name: 'composer-voice',
    label: 'Voice / shortcuts',
  },
};

