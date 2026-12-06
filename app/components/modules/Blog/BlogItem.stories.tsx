import type { Meta, StoryObj } from '@storybook/react-vite';
import BlogItem from './BlogItem';

const meta = {
  title: 'Components/Blog/BlogItem',
  component: BlogItem,
  args: {
    title: 'Running Docker inside WSL without Docker Desktop',
    date: '2025-01-12',
    slug: 'docker-wsl',
    excerpt: 'A step-by-step setup for a lightweight Docker engine on WSL2.',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BlogItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoExcerpt: Story = { args: { excerpt: undefined } };
