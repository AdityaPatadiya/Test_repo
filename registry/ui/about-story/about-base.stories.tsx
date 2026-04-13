import About from '@/bases/base/components/ui/about';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/base/About',
  argTypes: {},
  render: (args) => <About {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    id: '2723df19af2a',
    name: 'anno-right-about',
    label: 'About',
  },
};

