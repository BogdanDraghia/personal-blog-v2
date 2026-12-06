import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleProjects, sampleTags } from '~/stories/fixtures';
import ProjectItem from './ProjectItem';

const getTagColor = new Map(sampleTags.map((t) => [t.name, t.color]));

const meta = {
  title: 'Components/Projects/ProjectItem',
  component: ProjectItem,
  args: { ...sampleProjects[0], getTagColor },
} satisfies Meta<typeof ProjectItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoThumbnail: Story = { args: { thumbnail: '' } };
export const LongContent: Story = {
  args: {
    title: 'A project with a deliberately long title that should wrap gracefully',
    content: 'A long description that runs over several lines. '.repeat(8),
  },
};
export const ManyTagsAndLinks: Story = {
  args: {
    tags: sampleTags.map((t) => t.name),
    links: [
      { label: 'Demo', url: 'https://example.com/demo' },
      { label: 'GitHub', url: 'https://example.com/repo' },
      { label: 'Write-up', url: 'https://example.com/post' },
    ],
  },
};
