# Tattoo studio by JS

Website for a tattoo studio in Maribor, Slovenia, built for a client and live since May 2025.
The studio edits all the content themselves in PocketBase.

**Live site:** [tattoostudiobyjs.si](https://tattoostudiobyjs.si/)

![Homepage of Tattoo studio by JS](docs/screenshot.png)

## Tech stack

- **Next.js 15** (App Router) and **React 19**
- **TypeScript** in strict mode
- **Tailwind CSS v4**
- **PocketBase** as the CMS and backend
- **Coolify** on a Hetzner server: the Next.js app and PocketBase, both self-hosted
- **Storybook 10** with **Vitest** (browser mode, Playwright) and **MSW** for tests

## Versions

- **`main`**: the first version, the one that is live. JavaScript, no tests.
- **`upgrade`**: this version. It's the same site and looks the same, but the code underneath was rebuilt:

### TypeScript
- Converted the whole app from JavaScript to strict TypeScript.
- Typed every PocketBase collection in one place (`src/types/pocketbase.ts`). `usePocketBase("faq")` returns typed FAQ records, and a typo in a collection name is a compile error.
- Replaced a hook that was called inside `.map()` (which breaks the rules of hooks) with a plain `fileUrl()` helper.
- Fixed a race condition in the data hook: an old request can no longer overwrite newer data.
- Added an error message for when content can't be loaded. Before, a section with an error just stayed empty. Now the page shows one message (`role="alert"`) through a React context, so every section shares it instead of each showing its own.

### Storybook and tests
- Every component and page has stories, 16 story files in total.
- **MSW** fakes the PocketBase API, so Storybook and the tests run without a backend. Stories cover loaded, empty and missing-image states.
- Interaction tests (play functions) check behaviour such as opening and closing FAQ answers, the mobile menu and the keyboard controls.
- Every story is also an accessibility test: **axe** runs on each one, and a violation fails the test.

### Accessibility
- A skip link ("Preskoči na vsebino") and a `<main>` landmark on every page.
- Mobile menu: `aria-expanded`, Escape closes it, and focus returns to the menu button.
- FAQ: closed answers are `inert`, so screen readers and the Tab key skip them.
- The merch slider still autoplays, as the client wants. It pauses on hover and focus, and it starts paused when the visitor has turned on reduced motion. A pause button appears for keyboard users.
- Fixed the heading order and the alt texts, and gave icon buttons Slovenian labels. Links that open a new tab say so to screen readers.

## Run it locally

You need Node.js 20 or newer.

```bash
cd frontend
npm install
npx playwright install chromium   # browser for the tests (first time only)
```

### Storybook and tests (no backend needed)

```bash
npm run storybook   # http://localhost:6006
npm test            # runs every story as a test, including the accessibility checks
```

### The site

The site needs a PocketBase backend. Copy the frontend variables from `.env.example` into `frontend/.env.local`, then run:

```bash
npm run dev         # http://localhost:3000
```

To run PocketBase locally with Docker:

1. Copy `.env.example` to `.env` in the project root and run `docker compose up`.
2. Open the admin panel at http://localhost:8080/_/ and create a superuser (the link is in the Docker output).
3. Go to **Settings → Import collections** and load `pocketbase/pb_schema.json`.

The schema has the 12 content collections: public read, admin-only write, and no content. Add a few records in the admin panel to see the site filled in. The TypeScript types for these collections are in `frontend/src/types/pocketbase.ts`.

## Project structure

```
frontend/src/
├── app/
│   ├── components/   # page sections (Hero, FAQ, Merch, …) and their stories
│   ├── blocks/       # small shared building blocks (GeneralContainer, MainHeading)
│   ├── nega/, kreme-za-nego/, portfolio/   # sub-pages
│   └── page.tsx      # homepage
├── hooks/usePocketBase.ts   # typed data hook
├── lib/pocketbase.ts        # PocketBase client, fileUrl()
├── types/pocketbase.ts      # types for every collection
└── mocks/pocketbase.ts      # MSW handlers with fake data for Storybook
```

## Known limitations

- **Colour contrast:** the brand coral (`#ff6f61`) on white is 2.7:1, and WCAG AA needs 4.5:1. A darker shade is waiting for the client's approval. Until then the axe `color-contrast` rule doesn't fail tests (`.storybook/preview.tsx`), but it still shows in the Storybook Accessibility panel.
- **Image alt texts:** merch slider images use a generic alt ("Merch, slika 1 od 3"). The next step is an `alt` field in PocketBase that the client can fill in.