import type { Metadata } from "next";
import KremeView from "./KremeView";
import { fetchCollection } from "@/lib/pocketbase";

export const metadata: Metadata = {
  title: "Kreme za nego",
};

// Rebuilt on the server at most every 60 seconds (see app/page.tsx)
export const revalidate = 60;

/** Loads the content from PocketBase. KremeView shows it. */
export default async function Kreme() {
  const items = await fetchCollection("kreme_za_nego");
  return <KremeView items={items} />;
}
