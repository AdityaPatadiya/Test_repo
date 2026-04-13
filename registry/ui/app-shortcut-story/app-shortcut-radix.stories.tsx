import AppShortcut from '@/bases/base/components/ui/app-shortcut';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/AppShortcut",
  argTypes: {},
  render: () => <AppShortcut />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
