import AddAppCreate from '@/bases/base/components/ui/add-app-create';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/AddAppCreate",
  argTypes: {},
  render: () => <AddAppCreate />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
