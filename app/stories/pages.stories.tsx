import type { Meta, StoryObj } from '@storybook/react-vite';
import Hero from '~/components/landing/Hero';
import BlogPage from '~/components/modules/Blog/BlogPage';
import ContactView from '~/components/modules/Contact/ContactView';
import ProjectsPage from '~/components/modules/Projects/ProjectsPage';
import { samplePosts, sampleProjects, sampleTags } from './fixtures';

/**
 * Each page body inside the real site frame (header + footer), with sample data.
 * Use these for layout work across viewports and themes.
 */
const meta = {
  title: 'Pages',
  parameters: { layout: 'fullscreen', pageLayout: true },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = { render: () => <Hero />, parameters: { route: '/' } };
export const Projects: Story = {
  render: () => <ProjectsPage projects={sampleProjects} tags={sampleTags} />,
  parameters: { route: '/projects' },
};
export const Blog: Story = {
  render: () => <BlogPage posts={samplePosts} />,
  parameters: { route: '/blog' },
};
export const Contact: Story = { render: () => <ContactView />, parameters: { route: '/contact' } };
