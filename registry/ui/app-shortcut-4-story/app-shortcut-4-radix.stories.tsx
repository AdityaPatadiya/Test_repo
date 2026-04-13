import AppShortcut4 from '@/bases/base/components/ui/app-shortcut-4';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/AppShortcut4",
  argTypes: {},
  render: () => <AppShortcut4 />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
