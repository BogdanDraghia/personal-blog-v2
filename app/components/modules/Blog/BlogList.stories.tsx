import type { Meta, StoryObj } from '@storybook/react-vite';
import { samplePosts } from '~/stories/fixtures';
import BlogList from './BlogList';

const meta = {
  title: 'Components/Blog/BlogList',
  component: BlogList,
  args: { posts: samplePosts },
} satisfies Meta<typeof BlogList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SinglePost: Story = { args: { posts: samplePosts.slice(0, 1) } };
