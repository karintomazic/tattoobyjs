import type { Preview } from '@storybook/nextjs-vite'
import { mswLoader } from 'msw-storybook-addon/csf3'
// Tailwind and the site's global styles, so stories look like the real site
import '../src/app/globals.css'
import { pocketbaseHandlers } from '../src/mocks/pocketbase'
import { LoadErrorProvider } from '../src/context/LoadErrorContext'

const preview: Preview = {
  // Like layout.tsx: every story can report and show a loading error
  decorators: [
    (Story) => (
      <LoadErrorProvider>
        <Story />
      </LoadErrorProvider>
    ),
  ],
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
