import type { Meta, StoryObj } from '@storybook/react-vite';
import PageLayout from './PageLayout';

/** The full page frame from app/root.tsx with placeholder content: use it to tune spacing and widths. */
const meta = {
  title: 'Layout/PageLayout',
  component: PageLayout,
  parameters: { layout: 'fullscreen' },
  args: {
    children: (
      <div style={{ outline: '1px dashed currentColor', padding: 24 }}>
        <h1>Page content</h1>
        <p>The dashed box shows the width of the centered main column.</p>
      </div>
    ),
  },
} satisfies Meta<typeof PageLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const Mobile: Story = { globals: { viewport: { value: 'mobile1', isRotated: false } } };
