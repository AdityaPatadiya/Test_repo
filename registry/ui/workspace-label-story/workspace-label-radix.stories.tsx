import WorkspaceLabel from '@/bases/base/components/ui/workspace-label';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/WorkspaceLabel",
  argTypes: {},
  render: () => <WorkspaceLabel />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
