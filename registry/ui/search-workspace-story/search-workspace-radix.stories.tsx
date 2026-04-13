import SearchWorkspace from '@/bases/base/components/ui/search-workspace';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/SearchWorkspace",
  argTypes: {},
  render: () => <SearchWorkspace />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
