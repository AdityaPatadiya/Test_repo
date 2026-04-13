import Notifications from '@/bases/base/components/ui/notifications';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/Notifications",
  argTypes: {},
  render: () => <Notifications />, 
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
