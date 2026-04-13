import WorkspaceActions from '@/bases/base/components/ui/workspace-actions';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/WorkspaceActions",
  argTypes: {},
  render: () => <WorkspaceActions />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
