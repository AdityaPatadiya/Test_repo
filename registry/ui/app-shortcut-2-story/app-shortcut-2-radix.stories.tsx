import AppShortcut2 from '@/bases/base/components/ui/app-shortcut-2';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/AppShortcut2",
  argTypes: {},
  render: () => <AppShortcut2 />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
