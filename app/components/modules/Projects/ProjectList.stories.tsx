import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleProjects, sampleTags } from '~/stories/fixtures';
import ProjectList from './ProjectList';

const meta = {
  title: 'Components/Projects/ProjectList',
  component: ProjectList,
  args: { projects: sampleProjects, tags: sampleTags },
} satisfies Meta<typeof ProjectList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SingleProject: Story = { args: { projects: sampleProjects.slice(0, 1) } };
