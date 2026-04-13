import WorkspaceName from '@/bases/base/components/ui/workspace-name';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/WorkspaceName",
  argTypes: {},
  render: () => <WorkspaceName />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
