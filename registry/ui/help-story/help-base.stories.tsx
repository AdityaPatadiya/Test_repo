import Help from '@/bases/base/components/ui/help';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/base/Help",
  argTypes: {},
  render: () => <Help />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {};
