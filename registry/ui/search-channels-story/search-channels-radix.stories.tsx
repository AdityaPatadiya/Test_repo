import SearchChannels from '@/bases/base/components/ui/search-channels';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/SearchChannels",
  argTypes: {},
  render: () => <SearchChannels />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
