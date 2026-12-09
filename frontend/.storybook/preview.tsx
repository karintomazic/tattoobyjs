import type { Preview } from '@storybook/nextjs-vite'
import { mswLoader } from 'msw-storybook-addon/csf3'
// Tailwind and the site's global styles, so stories look like the real site
import '../src/app/globals.css'
import { pocketbaseHandlers } from '../src/mocks/pocketbase'

const preview: Preview = {
  // Starts MSW before each story, so its requests get fake answers
  loaders: [mswLoader()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    // Page stories fetch from PocketBase like the real pages: MSW answers
    // with the fake data. A story can replace the `pocketbase` group.
    msw: {
      handlers: {
        pocketbase: pocketbaseHandlers,
      },
    },
    a11y: {
      test: 'error',
      config: {
        rules: [
          { id: 'color-contrast', enabled: false },
        ],
      },
    }
  },
};

export default preview;
