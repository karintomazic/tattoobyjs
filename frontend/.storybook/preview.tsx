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

    // Every story gets the fake PocketBase data by default.
    // A story can replace the `pocketbase` group, e.g. with emptyHandlers.
    msw: {
      handlers: {
        pocketbase: pocketbaseHandlers,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;
