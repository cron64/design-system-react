import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../src/index.css';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        page: { name: 'bg-default', value: 'var(--bg-default)' },
        subtle: { name: 'bg-subtle', value: 'var(--bg-subtle)' },
      },
    },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  initialGlobals: { backgrounds: { value: 'page' } },
});