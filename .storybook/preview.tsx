import type { Preview } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import PageLayout from '../app/components/layout/PageLayout';
// Same global styles as app/root.tsx
import '../app/app.css';
import '../app/components/styles/global.css';

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Site theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    // `parameters.pageLayout: true` renders the story inside the real page frame (header + footer).
    (Story, { parameters }) =>
      parameters.pageLayout ? (
        <PageLayout>
          <Story />
        </PageLayout>
      ) : (
        <Story />
      ),
    // Components use <Link>/<NavLink>; give every story a router.
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.route ?? '/']}>
        <Story />
      </MemoryRouter>
    ),
    // The site toggles .darkmode/.lightmode on <body> (see Header.tsx).
    (Story, { globals }) => {
      const dark = globals.theme === 'dark';
      document.body.classList.toggle('darkmode', dark);
      document.body.classList.toggle('lightmode', !dark);
      return <Story />;
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    a11y: { test: 'todo' },
    options: { storySort: { order: ['Pages', 'Layout', 'Components'] } },
  },
};

export default preview;
