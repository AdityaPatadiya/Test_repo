import StatusProfile from '@/bases/base/components/ui/status-profile';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/StatusProfile",
  argTypes: {},
  render: () => <StatusProfile />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
