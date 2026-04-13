import MembersList from '@/bases/base/components/ui/members-list';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/base/MembersList',
  argTypes: {},
  render: (args) => <MembersList {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    id: '22d8c1e499ec',
    name: 'members-list',
    label: 'Members list',
  },
};

