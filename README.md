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
- Typed every PocketBase collection in one place (`src/types/pocketbase.ts`). `fetchCollection("FAQ")` returns typed FAQ records, and a typo in a collection name is a compile error.
- Replaced a hook that was called inside `.map()` (which breaks the rules of hooks) with a plain `fileUrl()` helper.

### Server rendering
- Pages load their content from PocketBase on the server and are rebuilt at most every 60 seconds (`revalidate = 60`). Visitors and search engines get the full page in the HTML, instead of an empty page that fills in after JavaScript runs.
- Each page is split in two: `page.tsx` loads the data, and a View component (`HomeView`, `NegaView`, …) shows it from props. Sections get their data as props too.
- Only the parts that need the browser are client components: the navigation, the FAQ and the merch slider.
- If PocketBase is down when a page is rebuilt, Next.js keeps showing the last version that worked. `error.tsx` shows a message if a page can't be built at all.
- Links between pages use `next/link`, so moving between pages doesn't reload everything.
- The portfolio masonry grid is plain CSS columns instead of a JavaScript library.

### Security
- Rich text from PocketBase is cleaned with DOMPurify before it goes on the page, so it can't run scripts.
- Security headers in `next.config.mjs`, including a Content-Security-Policy. Anything loaded from a new outside address must be added there.

### Storybook and tests
- Every component and page has stories, 16 story files in total.
- Stories pass fake records (`src/mocks/pocketbase.ts`) to the components as props, and **MSW** answers the image requests, so Storybook and the tests run without a backend. Stories cover loaded, empty and missing-image states, and a test checks that dangerous HTML is removed.
- Interaction tests (play functions) check behaviour such as opening and closing FAQ answers, the mobile menu and the keyboard controls.
- Every story is also an accessibility test: **axe** runs on each one, and a violation fails the test.

### Accessibility
- A skip link ("Preskoči na vsebino") and a `<main>` landmark on every page.
- Mobile menu: a native `<dialog>` opened with `showModal()`, so focus moves into it and stays there until it closes. `aria-expanded`, Escape closes it, and focus returns to the menu button.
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
npm run lint        # ESLint with the Next.js rules
```

### The site

The site needs a PocketBase backend, also for `npm run build`, because pages are built with their content. Copy the frontend variables from `.env.example` into `frontend/.env.local`, then run:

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
│   ├── nega/, kreme-za-nego/, portfolio/   # sub-pages (page.tsx + View)
│   ├── page.tsx      # homepage: loads the data
│   ├── HomeView.tsx  # homepage: shows it
│   └── error.tsx     # shown if a page can't load its content
├── lib/pocketbase.ts        # PocketBase client, fetchCollection(), fileUrl()
├── lib/richTextUtils.ts     # cleans rich text (DOMPurify), adds list icons
├── lib/fonts.ts             # the Merriweather heading font
├── types/pocketbase.ts      # types for every collection
└── mocks/pocketbase.ts      # MSW handlers with fake data for Storybook
```

## Known limitations

- **Colour contrast:** the brand coral (`#ff6f61`) on white is 2.7:1, and WCAG AA needs 4.5:1. A darker shade is waiting for the client's approval. Until then the axe `color-contrast` rule doesn't fail tests (`.storybook/preview.tsx`), but it still shows in the Storybook Accessibility panel.
- **Image alt texts:** merch slider images use a generic alt ("Merch, slika 1 od 3"). The next step is an `alt` field in PocketBase that the client can fill in.