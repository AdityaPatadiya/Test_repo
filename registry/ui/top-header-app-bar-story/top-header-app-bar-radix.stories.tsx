import TopHeaderAppBar from '@/bases/base/components/ui/top-header-app-bar';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/TopHeaderAppBar",
  argTypes: {},
  render: () => <TopHeaderAppBar />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
