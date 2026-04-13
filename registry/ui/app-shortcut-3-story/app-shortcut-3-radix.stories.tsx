import AppShortcut3 from '@/bases/base/components/ui/app-shortcut-3';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/AppShortcut3",
  argTypes: {},
  render: () => <AppShortcut3 />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
