import AboutHeader from '@/bases/base/components/ui/about-header';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<{ id: string; name: string; label: string; }> = {
  title: 'design/radix/AboutHeader',
  argTypes: {},
  render: (args) => <AboutHeader {...args} />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {
  args: {
    id: '1784b96399e7',
    name: 'right-about',
    label: 'About header',
  },
};

