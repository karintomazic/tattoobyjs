// Fake PocketBase data and MSW handlers for Storybook and tests.
// Stories never call the live PocketBase: every request to
// /api/collections/... or /api/files/... is answered from here.
// The text is placeholder content, not the studio's real content.
import { http, HttpResponse } from "msw";
import type {
  BaseRecord,
  CollectionName,
  Collections,
} from "@/types/pocketbase";

/** The fields every record has, filled with fake values. */
function base(collectionName: CollectionName, id: string): BaseRecord {
  return {
    id,
    collectionId: `${collectionName}_col`,
    collectionName,
    created: "2025-01-01 10:00:00.000Z",
    updated: "2025-01-01 10:00:00.000Z",
  };
}

const list = `<ul><li>Prva točka seznama</li><li>Druga točka seznama</li><li>Tretja točka seznama</li></ul>`;
const paragraph = `<p>Primer besedila iz urejevalnika v PocketBase. Tukaj je lahko <strong>krepko</strong> besedilo in povezava.</p>`;

/** Fake records for every collection. */
export const mockCollections: {
  [Name in CollectionName]: Collections[Name][];
} = {
  hero: [
    {
      ...base("hero", "hero1"),
      heading1: "Tattoo studio",
      heading2: "by JS",
      hero_image: "hero.jpg",
      text1: "Maribor",
      text2: "Po dogovoru",
      text3: "Unikatni motivi",
    },
  ],
  about: [
    {
      ...base("about", "about1"),
      subtitle: "O meni",
      title: "Naslov sekcije o meni",
      text: "Kratek uvodni odstavek o tatuatorju.",
      content: paragraph,
      content2: list,
      content3: list,
      img1: "about1.jpg",
      img2: "about2.jpg",
      img3: "about3.jpg",
      img4: "about4.jpg",
    },
  ],
  nasveti: [
    {
      ...base("nasveti", "nasveti1"),
      subtitle: "Nasveti",
      title: "Naslov sekcije z nasveti",
      content: paragraph + list,
      img: "nasveti.jpg",
    },
  ],
  dodatni_napotki: [
    {
      ...base("dodatni_napotki", "napotki1"),
      subtitle: "Dodatni napotki",
      title: "Naslov sekcije z napotki",
      text: "Kratek uvodni odstavek.",
      content: paragraph + list,
      img: "napotki.jpg",
    },
  ],
  darilni_boni: [
    {
      ...base("darilni_boni", "boni1"),
      title: "Darilni boni",
      content: paragraph,
      img: "boni.jpg",
    },
  ],
  FAQ: [1, 2, 3, 4].map((n) => ({
    ...base("FAQ", `faq${n}`),
    question: `Primer vprašanja številka ${n}?`,
    answer: `<p>Odgovor na vprašanje številka ${n}.</p>`,
  })),
  merch_content: [
    {
      ...base("merch_content", "merch1"),
      subtitle: "Merch",
      title: "Naslov sekcije merch",
      text: "Kratek uvodni odstavek.",
      content: list,
    },
  ],
  merch_images: [1, 2, 3].map((n) => ({
    ...base("merch_images", `merchimg${n}`),
    img: `merch${n}.jpg`,
  })),
  portfolio: [1, 2, 3, 4, 5, 6].map((n) => ({
    ...base("portfolio", `portfolio${n}`),
    img: `tattoo${n}.jpg`,
  })),
  portfolio_text: [
    {
      ...base("portfolio_text", "portfoliotext1"),
      subtitle: "Portfolio",
      title: "Naslov portfolia",
      text: "Kratek uvodni odstavek.",
      content: paragraph,
    },
  ],
  nega: [
    {
      ...base("nega", "nega1"),
      subtitle: "Nega",
      title: "Naslov strani o negi",
      text1: "Kratek uvodni odstavek.",
      content1: paragraph + list,
      content2: paragraph,
      content3: list,
      img1: "nega1.jpg",
      img2: "nega2.jpg",
    },
  ],
  kreme_za_nego: [1, 2].map((n) => ({
    ...base("kreme_za_nego", `kreme${n}`),
    subtitle: `Krema ${n}`,
    title: `Ime kreme številka ${n}`,
    content: paragraph,
    img: `krema${n}.jpg`,
  })),
};

/** The shape PocketBase's getList() answers with. */
function listResponse(items: BaseRecord[]) {
  return {
    page: 1,
    perPage: 50,
    totalItems: items.length,
    totalPages: 1,
    items,
  };
}

/**
 * Every image request gets public/placeholder.jpg instead of a real photo.
 * Storybook serves the public folder, so the file is at /placeholder.jpg.
 */
async function placeholderImage() {
  const image = await fetch("/placeholder.jpg");
  return new HttpResponse(await image.arrayBuffer(), {
    headers: { "Content-Type": "image/jpeg" },
  });
}

// `*` at the start matches any server address, so these work no matter
// what NEXT_PUBLIC_POCKETBASE_URL is set to.
const recordsPath = "*/api/collections/:collection/records";

/** Default handlers: every collection returns its fake records. */
export const pocketbaseHandlers = [
  http.get(recordsPath, ({ params }) => {
    const name = params.collection as CollectionName;
    return HttpResponse.json(listResponse(mockCollections[name] ?? []));
  }),
  http.get("*/api/files/:collectionId/:recordId/:fileName", () =>
    placeholderImage(),
  ),
];

/** Handlers where every collection is empty, e.g. nothing entered yet. */
export const emptyHandlers = [
  http.get(recordsPath, () => HttpResponse.json(listResponse([]))),
];

/** Handlers where PocketBase is down: every request fails. */
export const errorHandlers = [
  http.get(recordsPath, () =>
    HttpResponse.json({ message: "Server error" }, { status: 500 }),
  ),
];
