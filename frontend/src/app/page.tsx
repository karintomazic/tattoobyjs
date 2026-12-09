import HomeView from "./HomeView";
import { fetchCollection } from "@/lib/pocketbase";

// The page is built on the server and rebuilt at most every 60 seconds,
// so changes made in PocketBase show up within a minute.
export const revalidate = 60;

/** Loads the homepage content from PocketBase. HomeView shows it. */
export default async function Home() {
  // All requests run at the same time instead of one after another
  const [hero, about, nasveti, napotki, boni, faqs, merch, merchImages] =
    await Promise.all([
      fetchCollection("hero"),
      fetchCollection("about"),
      fetchCollection("nasveti"),
      fetchCollection("dodatni_napotki"),
      fetchCollection("darilni_boni"),
      fetchCollection("FAQ"),
      fetchCollection("merch_content"),
      fetchCollection("merch_images"),
    ]);

  return (
    <HomeView
      hero={hero}
      about={about}
      nasveti={nasveti}
      napotki={napotki}
      boni={boni}
      faqs={faqs}
      merch={merch}
      merchImages={merchImages}
    />
  );
}
