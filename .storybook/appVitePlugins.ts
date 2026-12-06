import type { PluginOption } from 'vite';

/**
 * Storybook and its Vitest runner reuse the app's vite.config.ts plugins (Tailwind, MDX,
 * path aliases, imagetools), minus the React Router framework plugin, which expects to own
 * the whole app.
 */
export const appVitePlugins = (plugins: PluginOption[] = []): PluginOption[] =>
  plugins
    .flat(Infinity as 1)
    .filter(
      (p) => !(p && typeof p === 'object' && 'name' in p && p.name.startsWith('react-router'))
    );
