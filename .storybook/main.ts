import type { StorybookConfig } from '@storybook/react-vite';
import { appVitePlugins } from './appVitePlugins.ts';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../app/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    config.plugins = appVitePlugins(config.plugins);

    return config;
  },
};

export default config;
