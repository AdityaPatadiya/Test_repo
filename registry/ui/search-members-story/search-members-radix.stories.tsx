import SearchMembers from '@/bases/base/components/ui/search-members';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/SearchMembers',
  argTypes: {},
  render: (args) => <SearchMembers {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: 'b48ff4511fe2',
    name: 'right-search',
    label: 'Search members',
  },
};

