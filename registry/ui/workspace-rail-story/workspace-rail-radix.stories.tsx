import WorkspaceRail from '@/bases/base/components/ui/workspace-rail';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/WorkspaceRail",
  argTypes: {},
  render: () => <WorkspaceRail />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
