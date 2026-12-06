import type { Meta, StoryObj } from '@storybook/react-vite';
import Header from './Header';

const meta = {
  title: 'Layout/Header',
  component: Header,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const ActiveProjects: Story = { parameters: { route: '/projects' } };
/** Use the viewport toolbar to check the burger menu at other widths. */
export const Mobile: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };
