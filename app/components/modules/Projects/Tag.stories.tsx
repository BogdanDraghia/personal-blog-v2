import type { Meta, StoryObj } from '@storybook/react-vite';
import { sampleTags } from '~/stories/fixtures';
import Tag from './Tag';

const meta = {
  title: 'Components/Projects/Tag',
  component: Tag,
  args: { name: 'TypeScript', color: '#3178C6' },
  argTypes: { color: { control: 'color' } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LightBackground: Story = { args: { name: 'React', color: '#61DBFB' } };
export const DarkBackground: Story = { args: { name: 'CDK', color: '#232F3E' } };

/** Several background colors side by side, to check the automatic text contrast. */
export const ColorRange: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {sampleTags.map((t) => (
        <Tag key={t.name} {...t} />
      ))}
    </div>
  ),
};
