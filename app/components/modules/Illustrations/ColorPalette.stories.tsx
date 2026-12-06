import type { Meta, StoryObj } from '@storybook/react-vite';
import ColorPalette from './ColorPalette';

const meta = {
  title: 'Components/Illustrations/ColorPalette',
  component: ColorPalette,
  args: { colors: ['#7997F2', '#DCE8F2', '#7EBF8E', '#F2A766'] },
} satisfies Meta<typeof ColorPalette>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ManyColors: Story = {
  args: {
    colors: [
      '#7997F2',
      '#DCE8F2',
      '#7EBF8E',
      '#F2A766',
      '#232F3E',
      '#E34F26',
      '#FFFFFF',
      '#000000',
    ],
  },
};
