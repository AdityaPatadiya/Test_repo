import SearchChannels2 from '@/bases/base/components/ui/search-channels-2';
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "design/radix/SearchChannels2",
  argTypes: {},
  render: () => <SearchChannels2 />,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Radix: Story = {};
