import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { sampleIllustrations, sampleMixedIllustrations } from '~/stories/fixtures';
import IllustrationList from './IllustrationList';

const meta = {
  title: 'Components/Illustrations/IllustrationList',
  component: IllustrationList,
  args: { illustrations: sampleIllustrations, onItemClick: fn() },
} satisfies Meta<typeof IllustrationList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SingleItem: Story = { args: { illustrations: sampleIllustrations.slice(0, 1) } };
export const MixedAspectRatios: Story = { args: { illustrations: sampleMixedIllustrations } };
