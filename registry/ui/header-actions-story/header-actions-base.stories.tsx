import HeaderActions from '@/bases/base/components/ui/header-actions';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/base/HeaderActions",
  argTypes: {},
  render: () => <HeaderActions />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Base: Story = {};
